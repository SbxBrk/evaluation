
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(2);
new Int16Array(1655);
FuzzerInjectionPoint(3);
const v6 = new BigUint64Array(241);
FuzzerInjectionPoint(4);
new Float64Array(16);
FuzzerInjectionPoint(5);
function f10() {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    return f10;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = [[f10]];
FuzzerInjectionPoint(11);
class C14 extends f11 {

    static 268435441 = v13;

    get h() {
FuzzerInjectionPoint(14);
        Math.asin(f10);
FuzzerInjectionPoint(15);
        return 2147483647;
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
new C14();
FuzzerInjectionPoint(19);
new C14(v6, f11);
FuzzerInjectionPoint(20);
new C14();
FuzzerInjectionPoint(21);
new Int8Array(f10);
FuzzerInjectionPoint(22);
const v29 = new Uint32Array(3127);
FuzzerInjectionPoint(23);
const v32 = new BigInt64Array(2455);
FuzzerInjectionPoint(24);
function f33() {
FuzzerInjectionPoint(25);
    return v29;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
function f34(a35, a36, a37, a38) {
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
let v39 = f34(58022, 58022, v32, v29);
FuzzerInjectionPoint(30);
f34(2455, 3127, BigInt64Array, v39);
FuzzerInjectionPoint(31);
f34(3127, 58022, f34, 2455);
FuzzerInjectionPoint(32);
const v42 = f33();
FuzzerInjectionPoint(33);
f33();
FuzzerInjectionPoint(34);
let v44 = f33();
FuzzerInjectionPoint(35);
[v39,v44,...BigInt64Array] = v42;