
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v8 = {

        set b(a5) {
FuzzerInjectionPoint(4);
            a5.g = this;
FuzzerInjectionPoint(5);
            super[a5] = -7;
FuzzerInjectionPoint(6);
            gc();
FuzzerInjectionPoint(7);
        },

        h: 9.396405209640847,

        [1118926866]: -7,

        ...-7,

        [9.396405209640847]: -7,

        b: 9.396405209640847,

    };
FuzzerInjectionPoint(14);
    return v8;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
const v10 = [9223372036854775807,-56190,7,-4294967297,2147483649,9223372036854775807,3];
FuzzerInjectionPoint(18);
try { v10.some(f0); } catch (e) {}
FuzzerInjectionPoint(19);
const v12 = [1073741824,17331];
FuzzerInjectionPoint(20);
try { v12.unshift(f0); } catch (e) {}
FuzzerInjectionPoint(21);
try { v12.reduce(v12); } catch (e) {}
FuzzerInjectionPoint(22);
const v15 = [10,1073741825,16,-2,9007199254740992,-1,3];
FuzzerInjectionPoint(23);
try { v15.some(v15); } catch (e) {}
FuzzerInjectionPoint(24);
-4294967295 + -4294967295;
FuzzerInjectionPoint(25);
[-60038,1024,1,3,-6,-58621];
FuzzerInjectionPoint(26);
[4294967295];
FuzzerInjectionPoint(27);
let v23 = [-2147483648,10,10000,4294967297];
FuzzerInjectionPoint(28);
v23++;
FuzzerInjectionPoint(29);
function f25(a26, a27, a28) {
FuzzerInjectionPoint(30);
    const v29 = a27 ?? a27;
FuzzerInjectionPoint(31);
    v29 ?? v29;
FuzzerInjectionPoint(32);
    undefined ?? undefined;
FuzzerInjectionPoint(33);
    undefined ?? undefined;
FuzzerInjectionPoint(34);
    Set.g = Set;
FuzzerInjectionPoint(35);
    undefined ?? undefined;
FuzzerInjectionPoint(36);
    undefined ?? undefined;
FuzzerInjectionPoint(37);
    function f41(a42) {
FuzzerInjectionPoint(38);
        a42 + a42;
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    f41.arguments = f41;
FuzzerInjectionPoint(41);
    const v44 = f41.length;
FuzzerInjectionPoint(42);
    v44 / v44;
FuzzerInjectionPoint(43);
    function f46(a47, a48, a49) {
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    const v50 = Array(v44);
FuzzerInjectionPoint(46);
    v50[0] = v23;
FuzzerInjectionPoint(47);
    v50.map(f41);
FuzzerInjectionPoint(48);
    class C52 {

        constructor(a54, a55) {
FuzzerInjectionPoint(50);
            v50["getUTCHours"]("getUTCHours", f46);
FuzzerInjectionPoint(51);
        }

    }
FuzzerInjectionPoint(53);
    C52.length;
FuzzerInjectionPoint(54);
    C52.a = f25;
FuzzerInjectionPoint(55);
    C52.a = C52;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
class C59 extends f25 {

}
FuzzerInjectionPoint(59);
C59.e = C59;
FuzzerInjectionPoint(60);
C59.c = v12;
FuzzerInjectionPoint(61);
C59.c = C59;
FuzzerInjectionPoint(62);
const v60 = new C59();
FuzzerInjectionPoint(63);
try { v60.constructor(); } catch (e) {}
FuzzerInjectionPoint(64);
const v62 = new C59();
FuzzerInjectionPoint(65);
const t64 = v62.constructor;
FuzzerInjectionPoint(66);
new t64();
FuzzerInjectionPoint(67);
v62.constructor = f0;
FuzzerInjectionPoint(68);
const v65 = v62.constructor;
FuzzerInjectionPoint(69);
v65.e = v65;
FuzzerInjectionPoint(70);
v65()[1118926866];
FuzzerInjectionPoint(71);
%OptimizeFunctionOnNextCall(f25);
FuzzerInjectionPoint(72);
const v68 = f25();
FuzzerInjectionPoint(73);
v68 ?? v68;