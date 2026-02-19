
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = (15).e;
FuzzerInjectionPoint(2);
let v4;
FuzzerInjectionPoint(3);
try { v4 = v3(-0.4018276230995781); } catch (e) {}
FuzzerInjectionPoint(4);
const v6 = new WeakSet();
FuzzerInjectionPoint(5);
const v7 = {};
FuzzerInjectionPoint(6);
v7.f = v6;
FuzzerInjectionPoint(7);
const v8 = {};
FuzzerInjectionPoint(8);
v8.f = v6;
FuzzerInjectionPoint(9);
v8.g = -0.4018276230995781;
FuzzerInjectionPoint(10);
const v9 = {};
FuzzerInjectionPoint(11);
v9.f = v6;
FuzzerInjectionPoint(12);
v9.g = -0.4018276230995781;
FuzzerInjectionPoint(13);
v9.d = -0.4018276230995781;
FuzzerInjectionPoint(14);
const v10 = {};
FuzzerInjectionPoint(15);
v10.f = v6;
FuzzerInjectionPoint(16);
v10.g = -0.4018276230995781;
FuzzerInjectionPoint(17);
v10.b = v6;
FuzzerInjectionPoint(18);
class C11 {

    p(a13, a14) {
FuzzerInjectionPoint(20);
        new Proxy(a13, {});
FuzzerInjectionPoint(21);
        -(-0.4018276230995781);
FuzzerInjectionPoint(22);
        super.a;
FuzzerInjectionPoint(23);
        return 13;
FuzzerInjectionPoint(24);
    }

    constructor(a21, a22) {
FuzzerInjectionPoint(26);
        for (let [i28, i29] = (() => {
FuzzerInjectionPoint(27);
                let v23;
FuzzerInjectionPoint(28);
                try { v23 = v6.has(a22); } catch (e) {}
FuzzerInjectionPoint(29);
                try {
FuzzerInjectionPoint(30);
                    super.valueOf(v23, v6, v7);
FuzzerInjectionPoint(31);
                } catch(e25) {
FuzzerInjectionPoint(32);
                }
FuzzerInjectionPoint(33);
                return [0, 10];
FuzzerInjectionPoint(34);
            })();

            i28 < i29;

            i28++) {
FuzzerInjectionPoint(37);
            gc({ type: "minor" });
FuzzerInjectionPoint(38);
            let v40;
FuzzerInjectionPoint(39);
            try { v40 = v6.add(v6); } catch (e) {}
FuzzerInjectionPoint(40);
            v40.a = v4;
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
    }

}
FuzzerInjectionPoint(44);
new C11(-0.4018276230995781, 15);
FuzzerInjectionPoint(45);
new BigInt64Array(127);
FuzzerInjectionPoint(46);
try {
FuzzerInjectionPoint(47);
} catch(e45) {
FuzzerInjectionPoint(48);
}