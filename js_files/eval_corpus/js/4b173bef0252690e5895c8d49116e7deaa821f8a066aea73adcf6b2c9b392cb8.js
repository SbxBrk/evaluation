
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
const v3 = [2.220446049250313e-16];
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    const v12 = {

        o(a9, a10) {
FuzzerInjectionPoint(6);
            a9.flatMap();
FuzzerInjectionPoint(7);
            return a7;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    try { v12.o(16); } catch (e) {}
FuzzerInjectionPoint(11);
    try { v12.o(); } catch (e) {}
FuzzerInjectionPoint(12);
    try { v12.o(v3); } catch (e) {}
FuzzerInjectionPoint(13);
    return 16;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
const v20 = v2.buffer;
FuzzerInjectionPoint(20);
try { v20.slice(v20, 536870889n); } catch (e) {}