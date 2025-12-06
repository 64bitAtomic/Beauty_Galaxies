import colors from "../src/utilities/theme"
import { 
  Calendar, 
  CreditCard,
  MessageCircle, 

} from 'lucide-react';
const DashboardContent = () => {
  return <>
    <div className="space-y-6">
            <h1 className={`text-3xl font-bold ${colors.text.primary}`}>
              Welcome to Your Dashboard
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-pink-200 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-8 h-8 text-pink-600" />
                  <div>
                    <h3 className={`text-lg font-semibold ${colors.text.primary}`}>
                      Recent Bookings
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">3 active bookings</p>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-pink-200 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                  <CreditCard className="w-8 h-8 text-purple-600" />
                  <div>
                    <h3 className={`text-lg font-semibold ${colors.text.primary}`}>
                      Payment Status
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">All payments up to date</p>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-pink-200 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                  <MessageCircle className="w-8 h-8 text-pink-600" />
                  <div>
                    <h3 className={`text-lg font-semibold ${colors.text.primary}`}>
                      Messages
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">2 new messages</p>
                  </div>
                </div>
              </div>
            </div>
    </div>


  </>
}

export default DashboardContent
