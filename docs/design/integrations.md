# Cross-project integration

## Ownership and contracts

Ubangi owns the cockpit source, manifest and deployment script. MicroRX owns the compiler and browser runtime. Congo hosts the static plugin. Merrimack publishes the package and catalog metadata.

## Coordinated verification

Test the build and deployment script in Ubangi using a temporary plugin root. Test package publication in Merrimack and native WebView behavior in Congo. Record versions and platforms for cross-project results.

A future MicroRX worker target needs a separate configuration and explicit runtime declaration. Verify it with Congo before changing the static manifest.

Related records include UBG-BUILD-001 and UBG-PLG-001–002.
