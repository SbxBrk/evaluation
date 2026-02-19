
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f4() {
FuzzerInjectionPoint(8);
    return f4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f5(a6) {
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f7() {
FuzzerInjectionPoint(14);
    for (let v9 = 0; v9 < 32; v9++) {
FuzzerInjectionPoint(15);
        this["p" + v9] = v9;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return this;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v12 = f7();
FuzzerInjectionPoint(20);
function F13() {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
function f15() {
FuzzerInjectionPoint(24);
    return f7;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
function f16(a17, a18, a19) {
FuzzerInjectionPoint(27);
    return a18;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v32 = {

    toString(a21, a22, a23, a24) {
FuzzerInjectionPoint(31);
        function f25(a26, a27, a28, a29) {
FuzzerInjectionPoint(32);
            const v30 = { ...this };
FuzzerInjectionPoint(33);
            return f3;
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        f25(f5, this, v12, f4);
FuzzerInjectionPoint(36);
        return this;
FuzzerInjectionPoint(37);
    },

};
FuzzerInjectionPoint(39);
v32.toString(v32);