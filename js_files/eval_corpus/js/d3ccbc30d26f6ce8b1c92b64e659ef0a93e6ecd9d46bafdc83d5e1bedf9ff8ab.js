
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [268435441,65536,-9223372036854775807,2000888005,7,2147483647,-1,-1073741824];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = /\11/msgiy;
FuzzerInjectionPoint(4);
    with (v3) {
FuzzerInjectionPoint(5);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
            ([v1]).reduceRight(Set);
FuzzerInjectionPoint(7);
            function F9() {
FuzzerInjectionPoint(8);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
                Int8Array instanceof Int16Array;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            new F9();
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);