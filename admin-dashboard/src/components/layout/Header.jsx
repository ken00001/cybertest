import React from "react";
import { Menu, Bell, Search, User } from "lucide-react";
import { Button } from "../ui/Button";

export const Header = ({ onMenuToggle }) => {
  return (
    <header className="bg-white h-16 flex items-center justify-between border-b border-gray-300 px-6">
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onMenuToggle}
          className="lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        {/* User Profile */}
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-primary" />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-gray-900">Admin User</p>
            <p className="text-xs text-gray-500">admin@popyl.com</p>
          </div>
        </div>
      </div>
    </header>
  );
};
