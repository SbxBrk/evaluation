
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
let v2;

try { v2 = new C1(); } catch (e) {}
FuzzerInjectionPoint(5);
const v5 = Array();
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    function f7(a8) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(10);
        const v14 = f7 * 23588;
FuzzerInjectionPoint(11);
        v14 ** v14;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v16 = f9();
FuzzerInjectionPoint(14);
    try { v5(); } catch (e) {}
FuzzerInjectionPoint(15);
    class C18 {

        [v2] = v16;

        [0.6605149937330983];

        static [Float32Array] = f6;

    }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f6();

f6();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(24);
f6();