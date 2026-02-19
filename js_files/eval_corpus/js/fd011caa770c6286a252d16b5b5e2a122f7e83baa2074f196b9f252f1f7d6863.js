
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(64);

const v4 = this.WebAssembly;

try { v4.compile(v2); } catch (e) {}

Array.fromAsync().constructor.reject().then();

const v26 = {

    toString(a12, a13, a14, a15) {

        function f16(a17, a18, a19, a20) {

            ({ ...this }).testRunner.quit();

        }

        f16();

    },

};

const v27 = v26.__lookupGetter__;

try { v27(); } catch (e) {}

try { v26.toString(); } catch (e) {}