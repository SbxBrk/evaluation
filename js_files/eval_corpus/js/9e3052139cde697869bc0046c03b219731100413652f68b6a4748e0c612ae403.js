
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
    let v4 = {};
FuzzerInjectionPoint(6);
    new Float64Array(C1, C1, Float64Array);
FuzzerInjectionPoint(7);
    let [v6,,...v7] = v3;
FuzzerInjectionPoint(8);
    function f8(a9, a10) {
FuzzerInjectionPoint(9);
        return { ...v3 };
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    [v4,v4,C1] = v3;
FuzzerInjectionPoint(12);
    return v3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();