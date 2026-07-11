import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition bg-white"
          >
            <span className="font-medium text-gray-900 text-left">{item.title}</span>
            <ChevronDown
              size={20}
              className={`text-gray-600 transition-transform ${
                openIndex === index ? 'rotate-180' : ''
              }`}
            />
          </button>
          {openIndex === index && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <p className="text-gray-700 text-sm leading-relaxed">{item.content}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default Accordion
