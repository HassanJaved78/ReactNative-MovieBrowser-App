import { View, Text, FlatList, StyleSheet, ActivityIndicator } from "react-native"
import { s } from "react-native-size-matters"

import MoviesCard from "./MovieCard";

export default function MoviesSection({
    movies = [], 
    title, 
    isLoading = false
}) 
{
    return (
        <View>
            <Text style={styles.sectionTitle}>{title}</Text>

            <FlatList
                data={movies} 
                horizontal
                keyExtractor={item => item.id.toString()}
                renderItem={({item}) => (
                    <MoviesCard movie={item} />
                )}
                style = {styles.moviesSection}
                showsHorizontalScrollIndicator =  {false}
                windowSize={5}
                ListEmptyComponent={() => (
                    isLoading 
                    ? <ActivityIndicator /> 
                    : <Text>No movies found.</Text>
                )}
                initialNumToRender={4}
                maxToRenderPerBatch={4}
                decelerationRate="normal"
                snapToAlignment="start"
                disableIntervalMomentum={false}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    moviesSection: {
        marginBottom: s(16),
        // backgroundColor: "grey",
    //     height: "content"
        // paddingHorizontal: s(11)
        
    },

    sectionTitle: {
        fontSize: s(20),
        fontWeight: '700',
        // color: '#FFFFFF',
        marginBottom: s(8),
        // paddingHorizontal: s(16),
    }
})