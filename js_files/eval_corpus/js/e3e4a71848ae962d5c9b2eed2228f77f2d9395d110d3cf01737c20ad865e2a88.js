
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v2[5] = v2;
FuzzerInjectionPoint(5);
    const v5 = new BigUint64Array();
FuzzerInjectionPoint(6);
    const v8 = new Uint8Array(16);
FuzzerInjectionPoint(7);
    let v9 = 11n;
FuzzerInjectionPoint(8);
    function f10(a11) {
FuzzerInjectionPoint(9);
        const v15 = {

            65537: v5,

            [2098](a13) {
FuzzerInjectionPoint(12);
                v8.slice();
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
        v9 = a11;
FuzzerInjectionPoint(16);
        return v5;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(19);
    v2.at();
FuzzerInjectionPoint(20);
    for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(21);
        v17 - v17;
FuzzerInjectionPoint(22);
        const v19 = v2[v17];
FuzzerInjectionPoint(23);
        v19 ^ v19;
FuzzerInjectionPoint(24);
        const v21 = v0--;
FuzzerInjectionPoint(25);
        v21 - v21;
FuzzerInjectionPoint(26);
        const v23 = [v19];
FuzzerInjectionPoint(27);
        v23[0] = v23;
FuzzerInjectionPoint(28);
        v23.slice();
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    function f25(a26) {
FuzzerInjectionPoint(31);
        return a26;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    f25();
FuzzerInjectionPoint(34);
    return v8;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f1();
FuzzerInjectionPoint(37);
f1();
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(39);
f1();