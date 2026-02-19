
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [11,-11,27009,-65535,2147483647,22566,16,1,-58023];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    let v5;
FuzzerInjectionPoint(4);
    try { v5 = a2(v0); } catch (e) {}
FuzzerInjectionPoint(5);
    const v9 = {

        [a2](a7, a8) {
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v9.toLocaleString;
FuzzerInjectionPoint(10);
    v9.undefined();
FuzzerInjectionPoint(11);
    return v5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
let v12;
FuzzerInjectionPoint(14);
try { v12 = f1(f1); } catch (e) {}
FuzzerInjectionPoint(15);
const v13 = f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(v13, v0, v12);