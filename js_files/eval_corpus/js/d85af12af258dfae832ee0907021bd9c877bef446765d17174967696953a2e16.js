
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
        v8.fill(v8);
FuzzerInjectionPoint(8);
        for (let i11 = 0;

            (() => {
FuzzerInjectionPoint(10);
                const v13 = i11 < 7;
FuzzerInjectionPoint(11);
                function f14() {
FuzzerInjectionPoint(12);
                    return v13;
FuzzerInjectionPoint(13);
                }
FuzzerInjectionPoint(14);
                try { new F0(...f14, ...v8); } catch (e) {}
FuzzerInjectionPoint(15);
                [-9007199254740990,6221,16,737339930,65537];
FuzzerInjectionPoint(16);
                [-1750206087,-1024,6,816014497,9007199254740992,1980113154,-2147483647,-6,-1571356077,129];
FuzzerInjectionPoint(17);
                return v13;
FuzzerInjectionPoint(18);
            })();

            i11++) {
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        return a6;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f7();
FuzzerInjectionPoint(24);
    return f7();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f5();
FuzzerInjectionPoint(27);
f5();
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(29);
f5();