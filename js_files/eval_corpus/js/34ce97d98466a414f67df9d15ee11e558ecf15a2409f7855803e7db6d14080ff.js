
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(188);

Float32Array.prototype;

try { Float64Array.from(v2); } catch (e) {}

-1024n ^ -1024n;

class C11 {

    m(a13) {

        function f14(a15, a16) {

            class C17 {

            }

            return a15;

        }

        const v20 = { type: "function" };

        try { new v20(); } catch (e) {}

        new Worker(f14, v20);

    }

}

const v23 = new C11();

v23.m();