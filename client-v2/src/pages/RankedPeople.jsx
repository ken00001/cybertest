import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Header from "../components/layout/Header";
import Layout from "../components/layout/Layout";
import { useAuthContext } from "../context/AuthContext";
import { getPeopleByUserId } from "../services/api.service";


const RankedPeople = () => {
    const navigate = useNavigate();
    const { user } = useAuthContext();

    const [loading, setLoading] = useState(false);
    const [people, setPeople] = useState([]);


    useEffect(() => {
        const fetchPeople = async () => {
            if (!user?.id) {
                console.error("No user ID available");
                setPeople([]);
                return;
            }

            setLoading(true);
            try {
                const { data, error } = await getPeopleByUserId(user.id);
                if (error) {
                    console.error("Error fetching people:", error);
                    setPeople([]);
                } else {
                    setPeople(data || []);
                }
            } catch (error) {
                console.error("Error fetching people:", error);
                setPeople([]);
            } finally {
                setLoading(false);
            }
        };

        fetchPeople();
    }, [user?.id]);

    return (
        <Layout>
            <Header />
            <div className="mt-5 grid grid-cols-2 gap-2">
                {loading ? (
                    <div className="col-span-2 text-center py-4">
                        <div className="text-gray-500">Loading rated people...</div>
                    </div>
                ) : people.length === 0 ? (
                    <div className="col-span-2 text-center py-4">
                        <div className="text-gray-500">
                            No people have been rated yet.
                        </div>
                        <div className="text-sm text-gray-400 mt-1">
                            Start by rating someone using the "Rate Now" button above.
                        </div>
                    </div>
                ) : (
                    people
                        .slice()
                        .sort((a, b) => a.first_name.localeCompare(b.first_name))
                        .map((person) => (
                            <Link
                                key={person.id}
                                to={`/rank-update-one/${person.id}`}
                            >
                                <Button
                                    title={`${person.first_name} ${person.last_name}`}
                                    onClick={() =>
                                        navigate(`/rank-update-one/${person.id}`)
                                    }
                                    size="sm"
                                    className="px-2 text-xs"
                                    fullWidth
                                />
                            </Link>
                        ))
                )}
            </div>
        </Layout>
    );
};

export default RankedPeople;