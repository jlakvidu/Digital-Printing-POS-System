<script setup>
import { ref, computed, onMounted, defineEmits } from 'vue'
import { 
  XMarkIcon, 
  ChatBubbleLeftRightIcon, 
  UserIcon,
  ArrowRightOnRectangleIcon,
  PencilIcon,
  CheckIcon,
  Cog6ToothIcon,
  ClockIcon,
  ChevronDownIcon
} from '@heroicons/vue/24/outline'
import { connection } from '@/api/axios'

const emit = defineEmits(['toggleSidebar', 'toggleSidebarCashier'])

const showProfilePopup = ref(false)

const userProfile = ref({
    name: '',
    email: '',
    role: '',
    location: 'Colombo, Sri Lanka', // Default location
    phone: '',
    status: 'Active'
})

const loadUserProfile = () => {
    const userData = JSON.parse(localStorage.getItem('user'))
    if (userData) {
        userProfile.value = {
            name: userData.name || '',
            email: userData.email || '',
            role: userData.role || 'User',
            location: userData.location || 'Colombo, Sri Lanka',
            phone: userData.phone || '',
            status: userData.status || 'Active'
        }
    }
}

const handleSignOut = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    // Redirect to login page
    window.location.href = '/login'
}

onMounted(() => {
    loadUserProfile()
})

const toggleProfile = () => {
    showProfilePopup.value = !showProfilePopup.value
}

const isProfileHovered = ref(false)

const userRole = computed(() => {
  const userData = JSON.parse(localStorage.getItem('user'))
  return userData?.role || 'admin'
})

</script>

<template>
    <header class="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-gray-900 to-gray-800 backdrop-blur-sm border-b border-blue-900/30">
        <div class="max-w-[2000px] mx-auto px-6">
            <div class="flex justify-between items-center h-20">
                <!-- Animated Arrows and Company Name: Now grouped on the left -->
                <div class="flex items-center">
                    <div class="relative w-12 h-20 flex items-center">
                        <div class="absolute left-0 top-1/2 -translate-y-1/2 flex flex-row items-center gap-1 pointer-events-none select-none">
                            <svg class="w-6 h-6 text-blue-400 animate-bounce-left" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                            </svg>
                            <svg class="w-5 h-5 text-blue-300 animate-bounce-left delay-150" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 17l-5-5 5-5" />
                            </svg>
                        </div>
                    </div>
                    <div class="flex items-start space-x-3 ml-2">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                        </svg>
                        <h1 class="text-2xl font-bold text-white tracking-tight">
                            Weads Horana 
                            <span class="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 font-extrabold">Pvt Ltd</span>
                        </h1>
                    </div>
                </div>
                <div class="flex items-center space-x-6">
                    <!-- Removed notifications button and dropdown -->
                    <div class="flex items-center relative profile-container">
                        <div class="mr-3 hidden sm:block">
                            <p class="text-sm font-medium text-white">{{ userProfile.name }}</p>
                        </div>
                        <button @click="toggleProfile" 
                            @mouseenter="isProfileHovered = true"
                            @mouseleave="isProfileHovered = false"
                            class="relative flex items-center justify-center h-11 w-11 rounded-xl bg-gray-800/80 transition-all duration-300 hover:bg-gray-700 group"
                            :class="{ 'ring-2 ring-blue-500/50': showProfilePopup || isProfileHovered }">
                            <div class="relative">
                                <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=Felix" alt="avatar"
                                    class="w-9 h-9 rounded-lg transition-transform duration-300 group-hover:scale-105"
                                    :class="{ 'scale-95': showProfilePopup }">
                                <span class="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full ring-2 ring-gray-900"></span>
                            </div>
                            <ChevronDownIcon class="w-4 h-4 text-gray-400 absolute -right-5 hidden sm:block" 
                                :class="{ 'rotate-180 text-blue-400': showProfilePopup }" />
                        </button>

                        <div v-if="showProfilePopup"
                            class="absolute right-0 top-14 w-[420px] bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 rounded-xl shadow-2xl z-50 border border-blue-900/30 overflow-hidden">
                            <!-- Profile Header -->
                            <div class="relative p-6">
                                <!-- Background Gradient Effect -->
                                <div class="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10 opacity-50"></div>
                                
                                <div class="relative flex items-start justify-between">
                                    <div class="flex items-start gap-4">
                                        <!-- Avatar Section with Glow Effect -->
                                        <div class="relative group">
                                            <div class="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
                                            <div class="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl opacity-20 blur group-hover:opacity-30 transition-all duration-300"></div>
                                            <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=Felix" alt="avatar"
                                                class="relative w-20 h-20 rounded-xl ring-2 ring-white/10 shadow-xl transition-transform duration-300 group-hover:scale-105">
                                            <span class="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full ring-2 ring-gray-900"></span>
                                        </div>

                                        <!-- User Info -->
                                        <div class="flex-1 min-w-0">
                                            <div>
                                                <h3 class="text-xl font-bold text-white">{{ userProfile.name }}</h3>
                                                <p class="text-sm text-gray-300/80">{{ userProfile.email }}</p>
                                            </div>

                                            <!-- Badges -->
                                            <div class="flex gap-2 mt-3">
                                                <span class="px-2.5 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-green-500/10 to-emerald-500/10 text-green-300 border border-green-500/20 flex items-center gap-1.5">
                                                    <span class="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                                                    {{ userProfile.status }}
                                                </span>
                                            </div>
                                        </div>
                                    
                                        <!-- Moved close button to top-right -->
                                        <button @click="toggleProfile" 
                                            class="absolute top-0 right-0 p-1.5 hover:bg-white/5 rounded-lg transition-colors">
                                            <XMarkIcon class="w-5 h-5 text-gray-400 hover:text-white" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Profile Content -->
                            <div class="p-6 space-y-6 bg-gradient-to-b from-gray-800/50 to-gray-900/50 border-t border-white/5">
                                <div class="space-y-4">
                                    <!-- Info Sections with Gradient Borders -->
                                    <div class="relative p-4 rounded-lg bg-gray-800/50 overflow-hidden group transition-all duration-300 hover:bg-gray-800/70">
                                        <div class="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <div class="relative">
                                            <h4 class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Basic Information</h4>
                                            <div class="grid grid-cols-2 gap-4">
                                                <div class="space-y-1">
                                                    <p class="text-xs text-gray-400">Full Name</p>
                                                    <p class="text-sm text-white font-medium">{{ userProfile.name }}</p>
                                                </div>
                                                <div class="space-y-1">
                                                    <p class="text-xs text-gray-400">Email</p>
                                                    <p class="text-sm text-white">{{ userProfile.email }}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Status Section with Interactive Elements -->
                                    <div class="relative p-4 rounded-lg bg-gray-800/50 overflow-hidden group transition-all duration-300 hover:bg-gray-800/70">
                                        <div class="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <div class="relative">
                                            <h4 class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Role & Status</h4>
                                            <div class="grid grid-cols-2 gap-4">
                                                <div class="space-y-2 col-span-2">
                                                    <p class="text-xs text-gray-400">Status</p>
                                                    <span class="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full bg-green-500/10 text-green-300 border border-green-500/20">
                                                        <span class="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                                                        {{ userProfile.status }}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>

<style scoped>
.profile-dropdown {
    animation: profileDropdown 0.3s ease-out;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
                0 2px 4px -1px rgba(0, 0, 0, 0.06),
                0 20px 25px -5px rgba(0, 0, 0, 0.1),
                0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

@keyframes profileDropdown {
    from {
        opacity: 0;
        transform: translateY(-8px) scale(0.98);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

input[type="text"], input[type="email"], input[type="tel"], select {
    background-color: rgba(55, 65, 81, 0.5);
    border-color: rgb(75, 85, 99);
    border-radius: 0.5rem;
    color: white;
    font-size: 0.875rem;
}

input:focus, select:focus {
    border-color: rgb(59, 130, 246);
    outline: none;
    box-shadow: 0 0 0 1px rgb(59, 130, 246);
}

input, select, button {
    transition-property: all;
    transition-duration: 200ms;
}

.profile-container button:active {
    transform: scale(0.95);
}

.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes bounce-left {
  0%, 100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(-10px);
  }
}
.animate-bounce-left {
  animation: bounce-left 1.2s infinite;
}
.animate-bounce-left.delay-150 {
  animation-delay: 0.15s;
}

@keyframes fade-in-left {
  from {
    opacity: 0;
    transform: translateX(-8px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
.animate-fade-in-left {
  animation: fade-in-left 1.2s 0.5s both;
}

</style>