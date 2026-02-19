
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
            ([-4096,4,-15,-268435456]).pop();
FuzzerInjectionPoint(14);
            f9(v7);
FuzzerInjectionPoint(15);
            if (v8) {
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            return v1;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f5();
FuzzerInjectionPoint(20);
        v3 & v3;
FuzzerInjectionPoint(21);
        function f16() {
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    const v17 = /W/dsgi;
FuzzerInjectionPoint(25);
    function f18(a19, a20) {
FuzzerInjectionPoint(26);
        a19.charCodeAt(v17);
FuzzerInjectionPoint(27);
        return a20;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    return v1;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v22 = f0();
FuzzerInjectionPoint(32);
v22[2] = v22;
FuzzerInjectionPoint(33);
f0();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(35);
f0();
FuzzerInjectionPoint(36);