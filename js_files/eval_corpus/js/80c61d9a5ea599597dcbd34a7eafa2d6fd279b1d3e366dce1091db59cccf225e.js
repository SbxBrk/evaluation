
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    o() {
FuzzerInjectionPoint(3);
        this.f = this;
FuzzerInjectionPoint(4);
        function f3(a4) {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return true;
FuzzerInjectionPoint(7);
    }

    1073741825;

}
FuzzerInjectionPoint(10);
function f8() {
FuzzerInjectionPoint(11);
    return C1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(15);
        a12.g = a12;
FuzzerInjectionPoint(16);
        [-9007199254740990,268435439,129,268435439];
FuzzerInjectionPoint(17);
        f8 == C1;
FuzzerInjectionPoint(18);
        9223372036854775807 >> 9223372036854775807;
FuzzerInjectionPoint(19);
        9223372036854775807 >>> 9223372036854775807;
FuzzerInjectionPoint(20);
        let v21 = undefined;
FuzzerInjectionPoint(21);
        v21 = { h: 9.396405209640847, ...-7, [9.396405209640847]: -7 };
FuzzerInjectionPoint(22);
        [9223372036854775807,-56190,7,-4294967297,2147483649,9223372036854775807,3];
FuzzerInjectionPoint(23);
        const v26 = [1073741824,17331];
FuzzerInjectionPoint(24);
        try { v26.reduce(); } catch (e) {}
FuzzerInjectionPoint(25);
        const v28 = [10,1073741825,16,-2,9007199254740992,-1,3];
FuzzerInjectionPoint(26);
        try { v28.some(); } catch (e) {}
FuzzerInjectionPoint(27);
        [4294967295];
FuzzerInjectionPoint(28);
        const v34 = ([-2147483648,10,10000,4294967297])[3];
FuzzerInjectionPoint(29);
        function f35(a36, a37, a38) {
FuzzerInjectionPoint(30);
            function f43(a44) {
FuzzerInjectionPoint(31);
            }
FuzzerInjectionPoint(32);
            const v45 = f43.length;
FuzzerInjectionPoint(33);
            v45 / v45;
FuzzerInjectionPoint(34);
            const v47 = Array(v45);
FuzzerInjectionPoint(35);
            v47[0] = v34;
FuzzerInjectionPoint(36);
            v47.map(f43);
FuzzerInjectionPoint(37);
            class C49 {

                constructor(a51, a52) {
FuzzerInjectionPoint(39);
                }

            }
FuzzerInjectionPoint(41);
            C49.a = f35;
FuzzerInjectionPoint(42);
        }
FuzzerInjectionPoint(43);
        class C54 extends f35 {

        }
FuzzerInjectionPoint(45);
        C54.c = v26;
FuzzerInjectionPoint(46);
        new C54();
FuzzerInjectionPoint(47);
        const v56 = new C54();
FuzzerInjectionPoint(48);
        const v57 = v56?.constructor;
FuzzerInjectionPoint(49);
        try { v57(); } catch (e) {}
FuzzerInjectionPoint(50);
        %OptimizeFunctionOnNextCall(f35);
FuzzerInjectionPoint(51);
        f35();
FuzzerInjectionPoint(52);
        Math.log();
FuzzerInjectionPoint(53);
    }

}
FuzzerInjectionPoint(55);
function f61(a62, a63, a64) {
FuzzerInjectionPoint(56);
    a63 ?? a63;
FuzzerInjectionPoint(57);
    const v67 = ({}).f;
FuzzerInjectionPoint(58);
    try { v67(); } catch (e) {}
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
f61.caller = f61;
FuzzerInjectionPoint(61);
const v69 = f61(f61, f61);
FuzzerInjectionPoint(62);
try { v69.f(2n, f61, v69); } catch (e) {}
FuzzerInjectionPoint(63);
f61(v69, f61, v69);
FuzzerInjectionPoint(64);
%OptimizeMaglevOnNextCall(f61);
FuzzerInjectionPoint(65);
f61();
FuzzerInjectionPoint(66);
new C9(C9, f8);
FuzzerInjectionPoint(67);
new C9(9n, C1);
FuzzerInjectionPoint(68);
C1.b = C1;
FuzzerInjectionPoint(69);
function f75(a76) {
FuzzerInjectionPoint(70);
    return -1024;
FuzzerInjectionPoint(71);
}
FuzzerInjectionPoint(72);
f75(f75);
FuzzerInjectionPoint(73);
f75();
FuzzerInjectionPoint(74);
%OptimizeFunctionOnNextCall(f75);
FuzzerInjectionPoint(75);
f75();