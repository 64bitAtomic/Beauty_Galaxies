// src/pages/ServiceProviders/hooks/useServiceProviders.js
import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API_URL = "http://localhost:5000/api/service-provider";

export default function useServiceProviders() {
  const [serviceProviders, setServiceProviders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /** Normalize backend status to frontend format */
  const normalizeStatus = (status) => {
    switch (status?.toUpperCase()) {
      case "REQUESTED":
        return "Requested";
      case "ACCEPTED":
        return "Approved";
      case "REJECTED":
        return "Rejected";
      case "BLOCKED":
        return "Blocked";
      default:
        return status || "Unknown";
    }
  };

  /** Fetch all service providers */
  const fetchServiceProviders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${API_URL}/all`);
      const data = res.data.data?.map((sp) => ({
        ...sp,
        status: normalizeStatus(sp.status),
      })) || [];
      setServiceProviders(data);
    } catch (err) {
      console.error("Error fetching service providers:", err);
      setError("Failed to fetch service providers.");
      toast.error("Failed to fetch service providers.");
    } finally {
      setLoading(false);
    }
  }, []);

  /** Admin actions */
  const approveServiceProvider = async (id) => {
    try {
      await axios.put(`${API_URL}/${id}/approve`);
      toast.success("Provider approved successfully!");
      fetchServiceProviders();
    } catch (err) {
      console.error("Error approving provider:", err);
      toast.error("Failed to approve provider.");
    }
  };

  const rejectServiceProvider = async (id) => {
    try {
      await axios.put(`${API_URL}/${id}/reject`);
      toast.info("Provider rejected.");
      fetchServiceProviders();
    } catch (err) {
      console.error("Error rejecting provider:", err);
      toast.error("Failed to reject provider.");
    }
  };

  const blockServiceProvider = async (id) => {
    try {
      await axios.put(`${API_URL}/${id}/block`);
      toast.warn("Provider blocked!");
      fetchServiceProviders();
    } catch (err) {
      console.error("Error blocking provider:", err);
      toast.error("Failed to block provider.");
    }
  };

  const unblockServiceProvider = async (id) => {
    try {
      await axios.put(`${API_URL}/${id}/unblock`);
      toast.success("Provider unblocked!");
      fetchServiceProviders();
    } catch (err) {
      console.error("Error unblocking provider:", err);
      toast.error("Failed to unblock provider.");
    }
  };

  useEffect(() => {
    fetchServiceProviders();
  }, [fetchServiceProviders]);

  return {
    serviceProviders,
    loading,
    error,
    fetchServiceProviders,
    approveServiceProvider,
    rejectServiceProvider,
    blockServiceProvider,
    unblockServiceProvider,
  };
}
