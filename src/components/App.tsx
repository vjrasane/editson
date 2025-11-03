import { Box, Text } from "ink";
import React from "react";

interface AppProps {
    message: string;
}

export const App: React.FC<AppProps> = ({ message }) => {
    return (
        <Box borderStyle="round" borderColor="green" padding={0}>
            <Text color="cyan" bold>
                {message}
            </Text>
        </Box>
    );
};