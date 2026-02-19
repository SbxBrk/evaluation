
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array, Uint16Array, Uint16Array);
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(4);
        a10.e = a10;
FuzzerInjectionPoint(5);
        for (const v13 in [33178,-1538714954,-536870912,288788482,-4096]) {
FuzzerInjectionPoint(6);
            Array[v13];
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v16 = {

            valueOf() {
FuzzerInjectionPoint(10);
                return a9;
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
        return a10;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f8(4, f8);
FuzzerInjectionPoint(16);
    const v18 = f8(Int32Array, Int32Array);
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(18);
    f8(f8, v18);
FuzzerInjectionPoint(19);
    return Int32Array;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v1.valueOf = f2;
FuzzerInjectionPoint(22);
v1[984] = v1;