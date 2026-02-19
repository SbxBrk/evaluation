
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static 3170 = "object";

}
FuzzerInjectionPoint(4);
const v4 = new C3();
FuzzerInjectionPoint(5);
const v7 = Infinity - Infinity;
FuzzerInjectionPoint(6);
class C9 {

}
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f10 % 10;
FuzzerInjectionPoint(11);
-1.0040650004029655e+307 - -1.0040650004029655e+307;
FuzzerInjectionPoint(12);
function f16(a17, a18) {
FuzzerInjectionPoint(13);
    const v19 = { ..."object" };
FuzzerInjectionPoint(14);
    v19[770856202] = v19;
FuzzerInjectionPoint(15);
    return v19;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v20 = f16();
FuzzerInjectionPoint(18);
new BigUint64Array(8);
FuzzerInjectionPoint(19);
const t18 = "object";
FuzzerInjectionPoint(20);
t18[v7] += v7;
FuzzerInjectionPoint(21);
v20[-1] = C3;
FuzzerInjectionPoint(22);
new Int16Array();
FuzzerInjectionPoint(23);
function f29() {
FuzzerInjectionPoint(24);
    let v30 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(25);
    for (let v31 = 0; v31 < 5; v31++) {
FuzzerInjectionPoint(26);
        const v32 = {};
FuzzerInjectionPoint(27);
        v32.g = v32;
FuzzerInjectionPoint(28);
        v31 >> v31;
FuzzerInjectionPoint(29);
        const v34 = [];
FuzzerInjectionPoint(30);
        v30 ?? v30;
FuzzerInjectionPoint(31);
        const v39 = new Uint32Array(3127);
FuzzerInjectionPoint(32);
        let v43 = -941.2068589104925;
FuzzerInjectionPoint(33);
        [v30,...v43] = v39;
FuzzerInjectionPoint(34);
        Math.random();
FuzzerInjectionPoint(35);
        --v30;
FuzzerInjectionPoint(36);
        -57801 | v4;
FuzzerInjectionPoint(37);
        try { v34.reduce(); } catch (e) {}
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f29();