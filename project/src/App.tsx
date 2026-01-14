import React from 'react';
import { Dumbbell, TrendingUp, Flame, Target, Zap, Calendar, Award, Camera, Star, Wifi } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import html2canvas from 'html2canvas';
import { WhatsAppSimulator } from './components/WhatsAppSimulator';
import { useWhatsAppData } from './hooks/useWhatsAppData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function App() {
  const { workoutData, lastUpdate, updateData } = useWhatsAppData();

  const downloadImage = async () => {
    const element = document.getElementById('workout-card');
    if (element) {
      // Make all backgrounds transparent for Strava-style download
      const cards = element.querySelectorAll('.bg-white, .bg-gradient-to-br, .bg-gradient-to-r, .bg-gray-50, .from-white, .to-gray-50');
      const originalStyles = Array.from(cards).map(card => ({
        element: card as HTMLElement,
        originalBackground: (card as HTMLElement).style.background || '',
        originalBackgroundImage: (card as HTMLElement).style.backgroundImage || '',
        originalBackgroundColor: (card as HTMLElement).style.backgroundColor || ''
      }));
      
      // Make all backgrounds completely transparent
      cards.forEach(card => {
        (card as HTMLElement).style.background = 'transparent';
        (card as HTMLElement).style.backgroundImage = 'none';
        (card as HTMLElement).style.backgroundColor = 'transparent';
      });
      
      try {
        const canvas = await html2canvas(element, {
          scale: 2,
          backgroundColor: 'rgba(0,0,0,0)',
          allowTaint: true,
          useCORS: true,
          width: 375,
          height: 667,
          logging: false,
          removeContainer: true,
          foreignObjectRendering: false
        });
        
        // Create a new canvas with explicit transparency
        const transparentCanvas = document.createElement('canvas');
        transparentCanvas.width = canvas.width;
        transparentCanvas.height = canvas.height;
        const ctx = transparentCanvas.getContext('2d');
        
        if (ctx) {
          // Clear the canvas to ensure transparency
          ctx.clearRect(0, 0, transparentCanvas.width, transparentCanvas.height);
          // Draw the original canvas
          ctx.drawImage(canvas, 0, 0);
        }
        
        const link = document.createElement('a');
        link.download = 'workout-progress-2026.png';
        link.href = transparentCanvas.toDataURL('image/png');
        link.click();
      } catch (error) {
        console.error('Error generating image:', error);
      } finally {
        // Restore original styles
        originalStyles.forEach(({ element, originalBackground, originalBackgroundImage, originalBackgroundColor }) => {
          element.style.background = originalBackground;
          element.style.backgroundImage = originalBackgroundImage;
          element.style.backgroundColor = originalBackgroundColor;
        });
      }
    }
  };

  // New year exercises with fresh starting points
  const exercises = [
    { 
      name: 'extensora uni', 
      currentWeight: 95, 
      startWeight: 90,
      monthlyProgress: [90],
      reps: 8, 
      sets: 3,
      color: '#ef4444'
    },
    { 
      name: 'Panturilha', 
      currentWeight: 140, 
      startWeight: 135,
      monthlyProgress: [135],
      reps: 10, 
      sets: 3,
      color: '#8b5cf6'
    },
    { 
      name: 'Stiff', 
      currentWeight: 100, 
      startWeight: 155,
      monthlyProgress: [155],
      reps: 8, 
      sets: 3,
      color: '#10b981'
    },
    { 
      name: 'abs', 
      currentWeight: 85, 
      startWeight: 80,
      monthlyProgress: [80],
      reps: 8, 
      sets: 3,
      color: '#3b82f6'
    },
    { 
      name: 'Desenvolvimento', 
      currentWeight: 65, 
      startWeight: 60,
      monthlyProgress: [60],
      reps: 8, 
      sets: 3,
      color: '#f59e0b'
    }
  ];

  // New year weight goal - lean bulk phase
  const weightData = [73];

  const months = ['Jan'];

  const chartData = {
    labels: months,
    datasets: exercises.map((exercise, index) => ({
      label: exercise.name,
      data: exercise.monthlyProgress,
      borderColor: exercise.color,
      backgroundColor: `${exercise.color}20`,
      fill: false,
      tension: 0.4,
      pointBackgroundColor: exercise.color,
      pointBorderColor: '#ffffff',
      pointBorderWidth: 3,
      pointRadius: 5,
      pointHoverRadius: 7,
      borderWidth: 3
    }))
  };

  const weightChartData = {
    labels: months,
    datasets: [{
      label: 'Peso Corporal',
      data: weightData,
      borderColor: '#06b6d4',
      backgroundColor: 'rgba(6, 182, 212, 0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#06b6d4',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 3,
      pointRadius: 6,
      pointHoverRadius: 8,
      borderWidth: 4
    }]
  };

  const weightChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index' as const,
    },
    scales: {
      y: {
        min: 72,
        max: 76,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
          lineWidth: 1
        },
        ticks: {
          color: '#64748b',
          font: {
            size: 11,
            weight: '600'
          },
          callback: function(value: any) {
            return value + 'kg';
          }
        },
        border: {
          display: false
        }
      },
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
          lineWidth: 1
        },
        ticks: {
          color: '#64748b',
          font: {
            size: 11,
            weight: '700'
          }
        },
        border: {
          display: false
        }
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1e293b',
        bodyColor: '#475569',
        borderColor: 'rgba(6, 182, 212, 0.3)',
        borderWidth: 2,
        titleFont: {
          size: 12,
          weight: '700'
        },
        bodyFont: {
          size: 11,
          weight: '600'
        },
        padding: 12,
        cornerRadius: 12,
        callbacks: {
          label: function(context: any) {
            return `Peso: ${context.parsed.y}kg`;
          }
        }
      }
    }
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index' as const,
    },
    scales: {
      y: {
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
          lineWidth: 1
        },
        ticks: {
          color: '#64748b',
          font: {
            size: 11,
            weight: '600'
          }
        },
        border: {
          display: false
        }
      },
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
          lineWidth: 1
        },
        ticks: {
          color: '#64748b',
          font: {
            size: 11,
            weight: '700'
          }
        },
        border: {
          display: false
        }
      }
    },
    plugins: {
      legend: {
        labels: {
          color: '#1e293b',
          font: {
            size: 10,
            weight: '700'
          },
          boxWidth: 10,
          boxHeight: 10,
          padding: 10,
          usePointStyle: true,
          pointStyle: 'circle'
        },
        position: 'bottom' as const,
        align: 'center' as const
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1e293b',
        bodyColor: '#475569',
        borderColor: 'rgba(59, 130, 246, 0.3)',
        borderWidth: 2,
        titleFont: {
          size: 12,
          weight: '700'
        },
        bodyFont: {
          size: 11,
          weight: '600'
        },
        padding: 12,
        cornerRadius: 12
      }
    }
  };

  const totalProgress = exercises.reduce((acc, ex) => acc + ((ex.currentWeight - ex.startWeight) / ex.startWeight * 100), 0) / exercises.length;

  return (
    <div className="min-h-screen p-4 relative overflow-hidden" style={{ background: 'transparent' }}>
      
      {/* Download Button */}
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={downloadImage}
          className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-600 hover:via-blue-600 hover:to-purple-600 text-white px-6 py-3 rounded-full text-sm font-bold shadow-2xl transition-all duration-300 flex items-center gap-3 transform hover:scale-105"
        >
          <Camera className="w-4 h-4" />
          Download 2026
        </button>
      </div>

      <div className="max-w-sm mx-auto relative z-10">
        {/* Downloadable Card */}
        <div id="workout-card" className="p-6 rounded-3xl"
             style={{ width: '375px', minHeight: '667px', background: 'transparent' }}>
          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="p-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-3xl shadow-2xl">
                <Star className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-black text-gray-900 mb-3 tracking-tight">
              NOVO ANO 2026
            </h1>
            <p className="text-xl font-bold text-gray-800 mb-2">6 MESES</p>
            <div className="flex items-center justify-center gap-3 text-sm text-gray-600 font-semibold">
              <Calendar className="w-4 h-4" />
              <span>Jan - Jun 2026</span>
              <Zap className="w-4 h-4 text-cyan-500" />
            </div>
          </div>

          {/* Progress Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="p-5 rounded-3xl text-center transform hover:scale-105 transition-all duration-300" style={{ background: 'transparent' }}>
              <Award className="w-8 h-8 text-cyan-600 mx-auto mb-3" />
              <p className="text-2xl text-cyan-700 font-black">+{totalProgress.toFixed(0)}%</p>
              <p className="text-xs text-cyan-600 font-bold uppercase tracking-wide">Força</p>
            </div>
            <div className="p-5 rounded-3xl text-center transform hover:scale-105 transition-all duration-300" style={{ background: 'transparent' }}>
              <Target className="w-10 h-10 text-blue-600 mx-auto mb-3" />
              <p className="text-3xl text-blue-700 font-black">-1.5kg</p>
              <p className="text-sm text-blue-600 font-bold uppercase tracking-wide">Cutting</p>
            </div>
            <div className="p-5 rounded-3xl text-center transform hover:scale-105 transition-all duration-300" style={{ background: 'transparent' }}>
              <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <p className="text-2xl text-purple-700 font-black">6</p>
              <p className="text-xs text-purple-600 font-bold uppercase tracking-wide">Meses</p>
            </div>
          </div>

          {/* Weight Cut Chart */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl shadow-lg">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-xl font-black text-gray-800">Cutting 2026</h2>
            </div>
            <div className="h-[180px] mb-4">
              <Line data={weightChartData} options={weightChartOptions} />
            </div>
            <div className="flex justify-between items-center text-sm font-bold">
              <div className="text-center">
                <p className="text-gray-600">Peso Inicial</p>
                <p className="text-2xl text-cyan-600 font-black">{workoutData.weight}kg</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600">Meta Final</p>
                <p className="text-2xl text-blue-600 font-black">{workoutData.targetWeight}kg</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600">A Ganhar</p>
                <p className="text-2xl text-purple-600 font-black">{(workoutData.targetWeight - workoutData.weight).toFixed(1)}kg</p>
              </div>
            </div>
          </div>

          {/* Main Progress Chart */}
          <div className="p-5 rounded-3xl mb-6" style={{ background: 'transparent' }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl shadow-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-black text-gray-800"></h2>
              <h2 className="text-xl font-black text-gray-800">FORÇA 2026</h2>
            </div>
            <div className="h-[160px] mb-4">
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>

          {/* Exercise Cards */}
          <div className="grid gap-3 mb-6">
            {exercises.map((exercise, index) => {
              const progressPercent = ((exercise.currentWeight - exercise.startWeight) / exercise.startWeight * 100);
              return (
                <div key={exercise.name} className="p-4 rounded-3xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]" style={{ background: 'transparent' }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full shadow-lg border-2 border-white"
                        style={{ backgroundColor: exercise.color }}
                      ></div>
                      <h3 className="font-black text-gray-800 text-sm">{exercise.name}</h3>
                    </div>
                    <div className="text-xs bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 px-3 py-2 rounded-full border border-cyan-200 font-black">
                      +{progressPercent.toFixed(0)}%
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-6">
                      <span className="text-gray-600 font-semibold">
                        <span className="font-black text-gray-900 text-lg">{exercise.currentWeight}</span>kg
                      </span>
                      <span className="text-gray-600 font-semibold">
                        <span className="font-black text-gray-900">{exercise.reps}</span> reps
                      </span>
                      <span className="text-gray-600 font-semibold">
                        <span className="font-black text-gray-900">{exercise.sets}</span> sets
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Diet Section */}
          <div className="p-5 rounded-3xl mb-6" style={{ background: 'transparent' }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl shadow-lg">
                <Flame className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-base font-black text-gray-800">CUTTING DIET</h2>
              <h2 className="text-base font-black text-gray-800"></h2>
            </div>
            <div className="p-4 rounded-3xl" style={{ background: 'transparent' }}>
              <div className="flex justify-between items-center mb-3">
                <span className="text-gray-700 text-sm font-bold">Meta Diária</span>
                <span className="font-black text-orange-600 text-xl">{workoutData.targetCalories} kcal</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-3 overflow-hidden">
                <div className="bg-gradient-to-r from-cyan-400 to-blue-400 h-3 rounded-full shadow-lg" style={{ width: `${(workoutData.calories / workoutData.targetCalories * 100)}%` }}></div>
              </div>
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-600">{workoutData.calories} kcal consumidas</span>
                <span className="text-cyan-600">{Math.round(workoutData.calories / workoutData.targetCalories * 100)}%</span>
              </div>
            </div>
          </div>

          {/* Motivational Footer */}
          <div className="text-center">
            <div className="p-5 rounded-3xl mb-4" style={{ background: 'transparent' }}>
              <p className="text-lg font-black bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                🚀 2026: LEAN BULK SEASON 🚀
              </p>
              <p className="text-sm text-gray-700 font-bold">
                Lean Bulk • Força • Massa Magra
              </p>
            </div>
            <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">
              #NewYear2026 #LeanBulk #NextLevel
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Simulator */}
      <WhatsAppSimulator onUpdate={updateData} />

      {/* Status Indicator */}
      {lastUpdate && (
        <div className="fixed top-6 left-6 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg z-40 flex items-center gap-2">
          <Wifi className="w-4 h-4" />
          {lastUpdate}
        </div>
      )}
    </div>
  );
}

export default App;