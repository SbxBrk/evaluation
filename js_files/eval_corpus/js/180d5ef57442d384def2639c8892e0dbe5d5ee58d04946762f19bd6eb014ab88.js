
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1,1084355500,65535,4294967295,2,-60688,10000];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = f2();
FuzzerInjectionPoint(6);
function f4() {
FuzzerInjectionPoint(7);
    const v5 = {};
FuzzerInjectionPoint(8);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v7 = {};
FuzzerInjectionPoint(11);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v11 = new Uint8ClampedArray();
FuzzerInjectionPoint(14);
    class C12 extends f2 {

    }
FuzzerInjectionPoint(16);
    for (const v14 in "2") {
FuzzerInjectionPoint(17);
        try {
FuzzerInjectionPoint(18);
        } catch(e16) {
FuzzerInjectionPoint(19);
        } finally {
FuzzerInjectionPoint(20);
            try {
FuzzerInjectionPoint(21);
            const t0 = "MIN_VALUE";
FuzzerInjectionPoint(22);
            t0("2", v14, v14, "MIN_VALUE");
FuzzerInjectionPoint(23);
            } catch (e) {}
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        new v3(1994075553, v14, ...v1, ...v11, "MIN_VALUE" / this, v14);
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    return f4;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
const v20 = f4();
FuzzerInjectionPoint(30);
f4();
FuzzerInjectionPoint(31);
const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(32);
function f24(a25, a26) {
FuzzerInjectionPoint(33);
    %OptimizeFunctionOnNextCall(v20);
FuzzerInjectionPoint(34);
    v20();
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
v23.toString = f24;
FuzzerInjectionPoint(37);
class C28 extends Set {

    [v23] = v23;

}