import { HeroUIProvider, Spinner } from '@heroui/react';
import { StrictMode } from 'react';

export default function Loader() {
    return (
        <HeroUIProvider>
            <StrictMode>
                <div className="flex h-screen w-full items-center justify-center">
                    <Spinner
                        classNames={{ label: 'text-foreground mt-4' }}
                        variant="dots"
                        size="lg"
                    />
                </div>
            </StrictMode>
        </HeroUIProvider>
    );
}
