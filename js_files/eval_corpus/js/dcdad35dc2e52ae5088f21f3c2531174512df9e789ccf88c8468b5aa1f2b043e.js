
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    e = 9007199254740992;

}
FuzzerInjectionPoint(4);
new C3();
FuzzerInjectionPoint(5);
let v6 = [-2147483648,-8,-16,65536,-65537,-1024,6,129];
FuzzerInjectionPoint(6);
const v7 = [3528,128,268435441,-2,-14771,3,9,3,-8,1073741825];
FuzzerInjectionPoint(7);
Uint16Array.length;
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    class C13 {

    }
FuzzerInjectionPoint(11);
    const v14 = new C13();
FuzzerInjectionPoint(12);
    Symbol.toStringTag;
FuzzerInjectionPoint(13);
    let v18 = 10;
FuzzerInjectionPoint(14);
    v18--;
FuzzerInjectionPoint(15);
    for (let v20 = 0; v20 < 10; v20++) {
FuzzerInjectionPoint(16);
        v20 ^ v20;
FuzzerInjectionPoint(17);
        class C22 {

        }
FuzzerInjectionPoint(19);
        const t18 = C22.prototype.constructor;
FuzzerInjectionPoint(20);
        new t18();
FuzzerInjectionPoint(21);
        v7 ?? v7;
FuzzerInjectionPoint(22);
        const v27 = %WasmStruct();
FuzzerInjectionPoint(23);
        class C28 {

        }
FuzzerInjectionPoint(25);
        try { C28.__lookupGetter__(v27); } catch (e) {}
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    function f30(a31, a32) {
FuzzerInjectionPoint(28);
        ("m").endsWith();
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    class C35 {

        constructor(a37, a38) {
FuzzerInjectionPoint(32);
            const v39 = this.e(f30, a38, a37);
FuzzerInjectionPoint(33);
            const v40 = this.e();
FuzzerInjectionPoint(34);
            %OptimizeFunctionOnNextCall(f30);
FuzzerInjectionPoint(35);
            f30(v40, v39);
FuzzerInjectionPoint(36);
        }

        e = f30;

    }
FuzzerInjectionPoint(39);
    new C35();
FuzzerInjectionPoint(40);
    class C43 {

        [-4294967295] = -4294967295;

    }
FuzzerInjectionPoint(43);
    try { new C43(); } catch (e) {}
FuzzerInjectionPoint(44);
    let v45 = 0;
FuzzerInjectionPoint(45);
    v45 < 2;
FuzzerInjectionPoint(46);
    v6 *= v14;
FuzzerInjectionPoint(47);
    v45++;
FuzzerInjectionPoint(48);
    try { C43(Uint16Array); } catch (e) {}
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f11();
FuzzerInjectionPoint(51);
f11();