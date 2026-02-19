
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v1 = 0.9465582471935173;
FuzzerInjectionPoint(5);
v1++;
FuzzerInjectionPoint(6);
function f4(a5) {
FuzzerInjectionPoint(7);
    const v6 = -1000000.0 + v1;
FuzzerInjectionPoint(8);
    function f7() {
FuzzerInjectionPoint(9);
        class C8 {

        }
FuzzerInjectionPoint(11);
        function f9(a10, a11) {
FuzzerInjectionPoint(12);
            return v6;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f9(C8, f7);
FuzzerInjectionPoint(15);
        return f4;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f7.apply(a5, f0);
FuzzerInjectionPoint(18);
    return v6;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
f4();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(23);
f4();