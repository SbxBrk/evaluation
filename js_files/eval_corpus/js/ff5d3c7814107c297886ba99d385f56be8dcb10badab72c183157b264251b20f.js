
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(2);
function f7() {
FuzzerInjectionPoint(3);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(4);
        ("HJm").startsWith();
FuzzerInjectionPoint(5);
        try { Math.clz32(); } catch (e) {}
FuzzerInjectionPoint(6);
        try { Math.expm1(-4294967295); } catch (e) {}
FuzzerInjectionPoint(7);
        new Int8Array();
FuzzerInjectionPoint(8);
        function f15(a16, a17, a18) {
FuzzerInjectionPoint(9);
            return a18;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f7();
FuzzerInjectionPoint(15);
const t13 = f7();
FuzzerInjectionPoint(16);
t13();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(18);
f7();
FuzzerInjectionPoint(19);