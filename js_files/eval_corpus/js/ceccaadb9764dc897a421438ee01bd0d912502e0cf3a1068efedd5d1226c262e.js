
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = Math.sign(Math); } catch (e) {}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v5 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(5);
    v5[1] = v1;
FuzzerInjectionPoint(6);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
        a8 ?? a8;
FuzzerInjectionPoint(8);
        function f11() {
FuzzerInjectionPoint(9);
            return a7;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        -f11;
FuzzerInjectionPoint(12);
        return a7;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f6(f6, f6());
FuzzerInjectionPoint(15);
    return f6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);