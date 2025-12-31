"use client";
import { motion } from "framer-motion";
import {DataList} from "@/constants/data"


const cardVariants = {
  hiddenLeft: { opacity: 0, x: -50 },
  hiddenRight: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
};

const ExtraData = () => {
  return (
    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
      {DataList.map((item, index) => {
        const Icon = item.icon;

      
        const initialVariant = index % 2 === 0 ? "hiddenLeft" : "hiddenRight";

        return (
          <motion.div
            key={index}
            className="
              bg-white rounded-xl p-6 flex items-start gap-4
              border border-gray-200 cursor-pointer shadow-sm
            "
            variants={cardVariants}
            initial={initialVariant}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }} 
            transition={{ type: "spring", stiffness: 300, damping: 25, delay: index * 0.15 }}
            whileHover={{ scale: 1.05, boxShadow: "0px 15px 25px rgba(0,0,0,0.15)" }}
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-gray-100 border border-gray-300">
              <Icon className="w-8 h-8 text-gray-700" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{item.description}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ExtraData;
