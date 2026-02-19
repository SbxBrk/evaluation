
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(8);
FuzzerInjectionPoint(2);
let v5 = 256 === -65537;
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    const v8 = ([536870912,4])[1];
FuzzerInjectionPoint(5);
    const v9 = v5--;
FuzzerInjectionPoint(6);
    const v10 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(7);
    v2[v8] = v9;
FuzzerInjectionPoint(8);
    const v16 = {

        m(a12, a13, a14) {
FuzzerInjectionPoint(10);
            return a14(v10);
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v5;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(18);
f6();