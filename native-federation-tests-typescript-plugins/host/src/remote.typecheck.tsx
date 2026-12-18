import Button from 'moduleFederationTypescript/button';

// @ts-expect-error The remote requires a callback.
<Button onClick={42} />;
