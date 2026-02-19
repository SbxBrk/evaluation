
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = {};
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = [-16980,1241665577,-13,9007199254740991,536870888,1051227767,0,-2147483649];
FuzzerInjectionPoint(4);
    const v4 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(5);
    const v5 = [-4.0,6.814922784170456,5.0,-6.114404480407417e+307,-26944.984716502368,1.1949859062582273e+307,221.0890424308502];
FuzzerInjectionPoint(6);
    const v6 = [54984];
FuzzerInjectionPoint(7);
    v4.concat(...v6, ...v6, ...v4);
FuzzerInjectionPoint(8);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(9);
        const v9 = v8 ** v8;
FuzzerInjectionPoint(10);
        v3[v8];
FuzzerInjectionPoint(11);
        v1--;
FuzzerInjectionPoint(12);
        v9 > 2.0;
FuzzerInjectionPoint(13);
        v5 instanceof f2;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v3;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);