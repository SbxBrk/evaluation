
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -4.0;
FuzzerInjectionPoint(2);
class C3 {

    10;

    static [-2] = 2147483648;

    static a = 536870889;

    get h() {
FuzzerInjectionPoint(7);
        Reflect.construct(C3, [], v1);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v8 = new C3();
FuzzerInjectionPoint(11);
const v9 = new C3();
FuzzerInjectionPoint(12);
const v10 = new C3();
FuzzerInjectionPoint(13);
let v11 = 7;
FuzzerInjectionPoint(14);
C3 << v8;
FuzzerInjectionPoint(15);
const v17 = +v8;
FuzzerInjectionPoint(16);
const v18 = v11--;
FuzzerInjectionPoint(17);
const v19 = Math.ceil(C3);
FuzzerInjectionPoint(18);
v18 / v8;
FuzzerInjectionPoint(19);
const v21 = new BigUint64Array(v11);
FuzzerInjectionPoint(20);
let v23;
FuzzerInjectionPoint(21);
try { v23 = v8.some(1702, -1855422350, v8, v17, -1000.0); } catch (e) {}
FuzzerInjectionPoint(22);
let v24 = 0;
FuzzerInjectionPoint(23);
while (v24) {
FuzzerInjectionPoint(24);
    v21[v21] = v19;
FuzzerInjectionPoint(25);
    v23();
FuzzerInjectionPoint(26);
    ++v1;
FuzzerInjectionPoint(27);
    v24++;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
for (let v28 = 0; v28 < 5; v28++) {
FuzzerInjectionPoint(30);
    v10[v28] = v28;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
class C29 {

}
FuzzerInjectionPoint(34);
C29[Symbol] = v9;