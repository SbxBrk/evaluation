
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C4 {

    #toString(a6) {
FuzzerInjectionPoint(5);
        let v9 = 4;
FuzzerInjectionPoint(6);
        this && v9;
FuzzerInjectionPoint(7);
        v9++;
FuzzerInjectionPoint(8);
        Math.ceil();
FuzzerInjectionPoint(9);
        return this;
FuzzerInjectionPoint(10);
    }

    ["fill"];

    static g;

    static 3;

    [f0];

}
FuzzerInjectionPoint(16);
function f13() {
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new BigInt64Array(3488);
FuzzerInjectionPoint(19);
new BigInt64Array(8);
FuzzerInjectionPoint(20);
new Float64Array(8);
FuzzerInjectionPoint(21);
function f24() {
FuzzerInjectionPoint(22);
    const v25 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(23);
    for (let v26 = 0; v26 < 5; v26++) {
FuzzerInjectionPoint(24);
        const v27 = v25[v26];
FuzzerInjectionPoint(25);
        const v28 = v27 <= v27;
FuzzerInjectionPoint(26);
        const v33 = {

            valueOf() {
FuzzerInjectionPoint(28);
                return v28;
FuzzerInjectionPoint(29);
            },

        };
FuzzerInjectionPoint(31);
        const v39 = undefined != v25 ? undefined : v25;
FuzzerInjectionPoint(32);
        !(v25 ** v28);
FuzzerInjectionPoint(33);
        (v39 === v25 ? v39 : v25)?.[1];
FuzzerInjectionPoint(34);
        v28 || v28;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f24();
FuzzerInjectionPoint(38);
f24();
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(40);
f24();