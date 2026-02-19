
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [167726739,-40412,-70547322];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v4 = [41093,536870912,268435456,-4,1606204286,-714986977,268435456];
FuzzerInjectionPoint(4);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
        const v9 = { a: a7, d: v0 };
FuzzerInjectionPoint(6);
        return a8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5(a3, f5, a2);
FuzzerInjectionPoint(9);
    const v11 = f5();
FuzzerInjectionPoint(10);
    const v12 = [-37086,256,536870888,-9007199254740991,-8];
FuzzerInjectionPoint(11);
    const v13 = { c: v4, ...v12 };
FuzzerInjectionPoint(12);
    const v15 = {};
FuzzerInjectionPoint(13);
    gc(v15);
FuzzerInjectionPoint(14);
    Math.acos(v15);
FuzzerInjectionPoint(15);
    return v11;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v21 = new Uint8Array(255);
FuzzerInjectionPoint(18);
v21.find(f1);
FuzzerInjectionPoint(19);