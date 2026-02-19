
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "c";
FuzzerInjectionPoint(2);
const v4 = new WeakSet();
FuzzerInjectionPoint(3);
class C5 {

    2 = "substring";

    static 9 = v4;

    static o(a7, a8) {
FuzzerInjectionPoint(7);
        const v9 = v4[1073741824];
FuzzerInjectionPoint(8);
        for (const v10 in v0) {
FuzzerInjectionPoint(9);
            const t8 = "boolean";
FuzzerInjectionPoint(10);
            t8.__proto__ = v0;
FuzzerInjectionPoint(11);
            const v14 = v0++;
FuzzerInjectionPoint(12);
            v0 * -1000000.0;
FuzzerInjectionPoint(13);
            Math.sqrt(-11467);
FuzzerInjectionPoint(14);
            -1000000.0 >>> v14;
FuzzerInjectionPoint(15);
            v0++;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        return v9;
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C5();
FuzzerInjectionPoint(21);
const v20 = new C5();
FuzzerInjectionPoint(22);
new C5();
FuzzerInjectionPoint(23);
[v20,"number"];
FuzzerInjectionPoint(24);
const v26 = [WeakSet,"substring","substring"];
FuzzerInjectionPoint(25);
[v20];
FuzzerInjectionPoint(26);
const v30 = this.console;
FuzzerInjectionPoint(27);
function f31(a32, a33) {
FuzzerInjectionPoint(28);
    a33 = a32;
FuzzerInjectionPoint(29);
    %VerifyType(WeakSet);
FuzzerInjectionPoint(30);
    return "boolean";
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
v30.toString = f31;
FuzzerInjectionPoint(33);
const v35 = this.console;
FuzzerInjectionPoint(34);
v35[Symbol.toPrimitive] = f31;
FuzzerInjectionPoint(35);
function f38(a39, a40) {
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
v26.toString = f38;
FuzzerInjectionPoint(38);
v35.time(v35);
FuzzerInjectionPoint(39);
v30.timeEnd();