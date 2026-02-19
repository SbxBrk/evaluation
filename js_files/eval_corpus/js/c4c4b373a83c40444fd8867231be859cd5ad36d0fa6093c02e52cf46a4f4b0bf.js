
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(1790);
FuzzerInjectionPoint(2);
const v3 = [512,-51089,2147483648,1877933799];
FuzzerInjectionPoint(3);
for (const v5 in "toTimeString") {
FuzzerInjectionPoint(4);
    function F6(a8, a9, a10) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v11 = new F6(1790, v2, v5);
FuzzerInjectionPoint(8);
    for (const v12 of v2) {
FuzzerInjectionPoint(9);
        const v14 = new Float64Array();
FuzzerInjectionPoint(10);
        const v15 = { ...v14 };
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    v3.__proto__ = v11;
FuzzerInjectionPoint(13);
    const v16 = new F6();
FuzzerInjectionPoint(14);
    new F6(v16);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);