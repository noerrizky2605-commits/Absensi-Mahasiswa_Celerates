import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaSave, FaArrowLeft, FaSpinner } from "react-icons/fa";

const AbsensiForm = ({ initialData, onSubmit, isEdit }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    nama: "",
    nim: "",
    tanggal: new Date().toISOString().split("T")[0],
    status: "Hadir",
    keterangan: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        nama: initialData.nama || "",
        nim: initialData.nim || "",
        tanggal: initialData.tanggal?.split("T")[0] || "",
        status: initialData.status || "Hadir",
        keterangan: initialData.keterangan || "",
      });
    }
  }, [initialData]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nama.trim()) newErrors.nama = "Nama wajib diisi";
    if (!formData.nim.trim()) newErrors.nim = "NIM wajib diisi";
    if (!formData.tanggal) newErrors.tanggal = "Tanggal wajib diisi";
    if (!formData.status) newErrors.status = "Status wajib dipilih";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  const statusOptions = [
    { value: "Hadir", label: "Hadir", color: "bg-green-500" },
    { value: "Izin", label: "Izin", color: "bg-yellow-500" },
    { value: "Sakit", label: "Sakit", color: "bg-orange-500" },
    { value: "Alpha", label: "Alpha", color: "bg-red-500" },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Nama */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Nama Mahasiswa <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="nama"
          value={formData.nama}
          onChange={handleChange}
          placeholder="Masukkan nama lengkap"
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
            errors.nama ? "border-red-500 bg-red-50" : "border-gray-300"
          }`}
        />
        {errors.nama && (
          <p className="mt-1 text-sm text-red-500">{errors.nama}</p>
        )}
      </div>

      {/* NIM */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          NIM <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="nim"
          value={formData.nim}
          onChange={handleChange}
          placeholder="Masukkan NIM"
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
            errors.nim ? "border-red-500 bg-red-50" : "border-gray-300"
          }`}
        />
        {errors.nim && (
          <p className="mt-1 text-sm text-red-500">{errors.nim}</p>
        )}
      </div>

      {/* Tanggal */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tanggal <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          name="tanggal"
          value={formData.tanggal}
          onChange={handleChange}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
            errors.tanggal ? "border-red-500 bg-red-50" : "border-gray-300"
          }`}
        />
        {errors.tanggal && (
          <p className="mt-1 text-sm text-red-500">{errors.tanggal}</p>
        )}
      </div>

      {/* Status */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Status Kehadiran <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {statusOptions.map((option) => (
            <label
              key={option.value}
              className={`flex items-center justify-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                formData.status === option.value
                  ? `border-blue-500 bg-blue-50 ring-2 ring-blue-200`
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <input
                type="radio"
                name="status"
                value={option.value}
                checked={formData.status === option.value}
                onChange={handleChange}
                className="sr-only"
              />
              <span
                className={`w-3 h-3 rounded-full ${option.color} mr-2`}
              ></span>
              <span className="font-medium text-gray-700">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Keterangan */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Keterangan (Opsional)
        </label>
        <textarea
          name="keterangan"
          value={formData.keterangan}
          onChange={handleChange}
          rows="3"
          placeholder="Tambahkan keterangan jika diperlukan..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
        ></textarea>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
        >
          <FaArrowLeft className="mr-2" />
          Kembali
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex-1 flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <FaSpinner className="animate-spin mr-2" />
              Menyimpan...
            </>
          ) : (
            <>
              <FaSave className="mr-2" />
              {isEdit ? "Update Data" : "Simpan Data"}
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default AbsensiForm;
