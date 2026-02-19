
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    let v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        const v5 = v4++;
FuzzerInjectionPoint(5);
        function f6() {
FuzzerInjectionPoint(6);
            return v5;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        let v7;
FuzzerInjectionPoint(9);
        try { v7 = new Int32Array(Int32Array, Int32Array); } catch (e) {}
FuzzerInjectionPoint(10);
        [v3,v3,v4,v3] = v3;
FuzzerInjectionPoint(11);
        -3 in v7;
FuzzerInjectionPoint(12);
        const v9 = [-12,-1024,9223372036854775807,-536870912,356952485,128,304013315,-3];
FuzzerInjectionPoint(13);
        const v10 = [334860249,16,131357597,20541,-5,-65535,257,-2147483647,-128];
FuzzerInjectionPoint(14);
        const v14 = {

            d: v4,

            set e(a12) {
FuzzerInjectionPoint(17);
                v9 | v5;
FuzzerInjectionPoint(18);
            },

            ...v10,

        };
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return v3;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f2();
FuzzerInjectionPoint(25);
f2();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(27);
f2();