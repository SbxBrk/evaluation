
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(17);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        return ("p")[0];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v7 = f4();
FuzzerInjectionPoint(7);
    v7 == v7;
FuzzerInjectionPoint(8);
    v2[10] = v7;
FuzzerInjectionPoint(9);
    class C9 extends f4 {

        n(a11) {
FuzzerInjectionPoint(11);
            return v7;
FuzzerInjectionPoint(12);
        }

    }
FuzzerInjectionPoint(14);
    return f3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v12 = f3.prototype;
FuzzerInjectionPoint(17);
v12.constructor(v12.constructor(Float32Array));
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(19);
f3();