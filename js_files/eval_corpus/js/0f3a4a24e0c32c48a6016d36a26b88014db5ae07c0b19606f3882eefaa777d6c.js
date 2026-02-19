
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000,-9223372036854775808,64262204,1073741824,-2072514375,-1073741824];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    let v6 = !(-v0);
FuzzerInjectionPoint(4);
    v6--;
FuzzerInjectionPoint(5);
    if (v6) {
FuzzerInjectionPoint(6);
        function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(7);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(f1, v0, v0);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1(v0, v0, f1);
FuzzerInjectionPoint(16);