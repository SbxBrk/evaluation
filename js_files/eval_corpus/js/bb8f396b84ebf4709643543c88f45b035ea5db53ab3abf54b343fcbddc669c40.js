
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
            a10 * a10;
FuzzerInjectionPoint(8);
            arguments.length;
FuzzerInjectionPoint(9);
            return f6;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f6(v3, BigUint64Array, -9007199254740991, v5);
FuzzerInjectionPoint(12);
        typeof C1;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();