
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[536870889,14,10000,40854,90633281,-33833,-526107381,33,-9346];
FuzzerInjectionPoint(2);
[-1362037815,2,8,5,536870912,12,1370909392,24836,-400949590,8];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    v5[5] = v5;
FuzzerInjectionPoint(6);
    new Uint8Array();
FuzzerInjectionPoint(7);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(8);
        v5[v9];
FuzzerInjectionPoint(9);
        undefined - 4053;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return 11n;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);