
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v2 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(4);
    const v3 = [54984];
FuzzerInjectionPoint(5);
    v2.concat(...v3, ...v3, ...v2);
FuzzerInjectionPoint(6);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
        const v6 = v5 / v5;
FuzzerInjectionPoint(8);
        v3.a = v1[v5] & v6;
FuzzerInjectionPoint(9);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(10);
            return a11;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);