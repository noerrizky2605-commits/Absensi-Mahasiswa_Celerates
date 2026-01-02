import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaSearch,  FaSync } from "react-icons/fa";
import AbsensiList from "../components/AbsensiList";
import DeleteModal from "../components/DeleteModal";
import Loading from "../components/Loading";
import { getAllAbsensi, deleteAbsensi } from "../services/api";

const Home = () => {
  const [absensi, setAbsensi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, data: null });
  const [notification, setNotification] = useState(null);

  const fetchAbsensi = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (filterStatus) params.status = filterStatus;
      if (filterDate) params.tanggal = filterDate;

      const response = await getAllAbsensi(params);
      setAbsensi(response.data || []);
    } catch (err) {
      setError("Gagal memuat data. Pastikan backend sudah berjalan.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, filterStatus, filterDate]);

  useEffect(() => {
    fetchAbsensi();
  }, [fetchAbsensi]);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDelete = async () => {
    try {
      await deleteAbsensi(deleteModal.data.id);
      setAbsensi((prev) =>
        prev.filter((item) => item.id !== deleteModal.data.id)
      );
      showNotification("Data berhasil dihapus!", "success");
    } catch (err) {
      showNotification("Gagal menghapus data!", "error");
    } finally {
      setDeleteModal({ isOpen: false, data: null });
    }
  };

  const openDeleteModal = (item) => {
    setDeleteModal({ isOpen: true, data: item });
  };

  const resetFilters = () => {
    setSearchTerm("");
    setFilterStatus("");
    setFilterDate("");
  };

  const stats = {
    total: absensi.length,
    hadir: absensi.filter((a) => a.status === "Hadir").length,
    izin: absensi.filter((a) => a.status === "Izin").length,
    sakit: absensi.filter((a) => a.status === "Sakit").length,
    alpha: absensi.filter((a) => a.status === "Alpha").length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Notification */}
        {notification && (
          <div
            className={`fixed top-20 right-4 z-50 px-6 py-3 rounded-lg shadow-lg animate-fade-in ${
              notification.type === "success"
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            {notification.message}
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              📚 Data Absensi Mahasiswa
            </h1>
            <p className="text-gray-600 mt-1">
              Kelola data kehadiran mahasiswa
            </p>
          </div>
          <Link
            to="/tambah"
            className="mt-4 sm:mt-0 inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md hover:shadow-lg"
          >
            <FaPlus className="mr-2" />
            Tambah Absensi
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-blue-500">
            <p className="text-sm text-gray-500">Total</p>
            <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-green-500">
            <p className="text-sm text-gray-500">Hadir</p>
            <p className="text-2xl font-bold text-green-600">{stats.hadir}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-yellow-500">
            <p className="text-sm text-gray-500">Izin</p>
            <p className="text-2xl font-bold text-yellow-600">{stats.izin}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-orange-500">
            <p className="text-sm text-gray-500">Sakit</p>
            <p className="text-2xl font-bold text-orange-600">{stats.sakit}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-red-500">
            <p className="text-sm text-gray-500">Alpha</p>
            <p className="text-2xl font-bold text-red-600">{stats.alpha}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari nama atau NIM..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter Status */}
            <div className="sm:w-48">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Semua Status</option>
                <option value="Hadir">Hadir</option>
                <option value="Izin">Izin</option>
                <option value="Sakit">Sakit</option>
                <option value="Alpha">Alpha</option>
              </select>
            </div>

            {/* Filter Date */}
            <div className="sm:w-48">
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Reset Button */}
            <button
              onClick={resetFilters}
              className="flex items-center justify-center px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <FaSync className="mr-2" />
              Reset
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {loading ? (
            <Loading />
          ) : error ? (
            <div className="text-center py-12">
              <div className="text-red-400 text-5xl mb-4">⚠️</div>
              <p className="text-red-600 font-medium">{error}</p>
              <button
                onClick={fetchAbsensi}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Coba Lagi
              </button>
            </div>
          ) : (
            <AbsensiList data={absensi} onDelete={openDeleteModal} />
          )}
        </div>

        {/* Delete Modal */}
        <DeleteModal
          isOpen={deleteModal.isOpen}
          onClose={() => setDeleteModal({ isOpen: false, data: null })}
          onConfirm={handleDelete}
          data={deleteModal.data}
        />
      </div>
    </div>
  );
};

export default Home;
