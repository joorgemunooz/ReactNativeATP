import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';


export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#ffd33d',
                headerStyle: {
                    backgroundColor: '#0A0B44',
                },
                headerShadowVisible: false,
                headerTintColor: '#fff',
                tabBarStyle: {
                    backgroundColor: '#25282D',
                },
            }}
        >
            <Tabs.Screen name="index" options={{
                title: 'Singles Ranking',headerTitleAlign: "center", tabBarIcon: ({ color, focused }) => (
                    <Ionicons name={focused ? 'person' : 'person-outline'} color={color} size={24} />
                ),
            }} />
            <Tabs.Screen name="doubles" options={{
                title: 'Doubles Ranking', headerTitleAlign: "center", tabBarIcon: ({ color, focused }) => (
                    <Ionicons name={focused ? 'people' : 'people-outline'} color={color} size={24} />
                )
            }} />
        </Tabs>
    );
}
