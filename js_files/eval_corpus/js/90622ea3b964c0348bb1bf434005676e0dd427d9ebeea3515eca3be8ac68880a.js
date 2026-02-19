
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.999488140890689e+307,792935.6002984357,255347.5717727237,-8.089312170838454,-371.27931800211945,-1e-15,-1000.0,-52125.97356876801,1000000000.0,2.220446049250313e-16];
FuzzerInjectionPoint(2);
function F1() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v5 = new Uint32Array(9);
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
        const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
        for (let i10 = -6, i11 = 10; i11; i11--) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(10);
            const v18 = v7[v17];
FuzzerInjectionPoint(11);
            try { v0(F1, v17, v18); } catch (e) {}
FuzzerInjectionPoint(12);
            v5[v18];
FuzzerInjectionPoint(13);
            break;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return this;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f6.call(f6(), F1, v5, f6);
FuzzerInjectionPoint(18);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(19);
    f6();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F1();
FuzzerInjectionPoint(22);