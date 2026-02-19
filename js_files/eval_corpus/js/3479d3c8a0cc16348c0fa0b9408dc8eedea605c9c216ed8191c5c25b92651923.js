
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = v1[v2];
FuzzerInjectionPoint(5);
        const v4 = [27100,3260,5];
FuzzerInjectionPoint(6);
        function f5() {
FuzzerInjectionPoint(7);
            const v6 = {};
FuzzerInjectionPoint(8);
            const v7 = { ...v6 };
FuzzerInjectionPoint(9);
            const v8 = v4 == f5;
FuzzerInjectionPoint(10);
            function f9(a10) {
FuzzerInjectionPoint(11);
                return f9;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f9(v7);
FuzzerInjectionPoint(14);
            if (v8) {
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            return v1;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        f5();
FuzzerInjectionPoint(19);
        v3 & v3;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v14 = /W/dsgi;
FuzzerInjectionPoint(22);
    function f15(a16, a17) {
FuzzerInjectionPoint(23);
        a16.charCodeAt(v14);
FuzzerInjectionPoint(24);
        return a17;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    return v1;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v19 = f0();
FuzzerInjectionPoint(29);
v19[2] = v19;
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);