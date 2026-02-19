
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return -46924n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new Date();
FuzzerInjectionPoint(5);
class C6 {

    constructor(a8, a9, a10, a11) {
FuzzerInjectionPoint(7);
        Reflect.ownKeys(("bigint").charAt, this);
FuzzerInjectionPoint(8);
    }

    static p(a17, a18) {
FuzzerInjectionPoint(10);
        /L/mviy;
FuzzerInjectionPoint(11);
        const v20 = delete Date[f3];
FuzzerInjectionPoint(12);
        [];
FuzzerInjectionPoint(13);
        return v20;
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
const v23 = new C6(-9223372036854775807n, -9223372036854775807n, -46924n);
FuzzerInjectionPoint(17);
const v24 = new C6(-46924n, v23, -9223372036854775807n, -46924n);
FuzzerInjectionPoint(18);
new C6(-9223372036854775807n, 8n, 8n, v24);
FuzzerInjectionPoint(19);
class C28 extends Date {

    constructor(a30, a31) {
FuzzerInjectionPoint(21);
        super(1000000000000.0);
FuzzerInjectionPoint(22);
        Object.defineProperty(v23, -2, { get: f3 });
FuzzerInjectionPoint(23);
        this[v23] = this;
FuzzerInjectionPoint(24);
    }

    static [Date] = C6;

}
FuzzerInjectionPoint(27);
new C28();
FuzzerInjectionPoint(28);
new C28(-9223372036854775807n, 925.3926573960996);
FuzzerInjectionPoint(29);
new C28(-9223372036854775807n, 925.3926573960996);
FuzzerInjectionPoint(30);
const v37 = new Int8Array(4096);
FuzzerInjectionPoint(31);
class C38 {

}
FuzzerInjectionPoint(33);
C38.name;
FuzzerInjectionPoint(34);
for (const v40 in v37) {
FuzzerInjectionPoint(35);
    const v41 = [v40];
FuzzerInjectionPoint(36);
    [4096,v40];
FuzzerInjectionPoint(37);
    [v41];
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
for (let v44 = 0; v44 < 5; v44++) {
FuzzerInjectionPoint(40);
}