import React, { useEffect, useState } from 'react';
import { apiService } from '../config/api';
export const Privacy: React.FC = () => {

    const [content, setContent] = useState<string | null>(""); // State to store fetched content
  const [loading, setLoading] = useState<boolean>(true); // State for loading indicator
  const [error, setError] = useState<string | null>(null); // State for error handling
 
  const fetchContent = async () => {
    try {
      const response = await apiService.getPrivacy();

      console.log("Privacy Response:", response.data.data[0].content);
      setContent(response.data.data[0].content); // Set the fetched content
    } catch (err) {
      console.error("Error fetching privacy content:", err);
      setError("Failed to load content. Please try again later.");
    } finally {
      setLoading(false); // Stop loading after data is fetched
    }
  };
    
      useEffect(() => {
        fetchContent();
      }, []);

    return (
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h1>Privacy, Security, and Legal</h1>
  
        {/* Show loading indicator */}
        {loading && <p>Loading content...</p>}
  
        {/* Show error message if fetching fails */}
        {error && <p style={{ color: "red" }}>{error}</p>}
  
        {/* Render content if available */}
        {!loading && !error && content && (
          <section style={{ marginBottom: "20px" }}>
            <h2>Privacy Policy</h2>
            {/* Render the HTML content */}
            <div
              dangerouslySetInnerHTML={{ __html: content }}
              style={{ lineHeight: "1.6", fontSize: "16px" }}
            />
          </section>
        )}
      </div>
      );
}