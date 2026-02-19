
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
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
[9223372036854775807,-56190,7,-4294967297,2147483649,9223372036854775807,3];
FuzzerInjectionPoint(20);
const v13 = [1073741824,17331];
FuzzerInjectionPoint(21);
try { v13.reduce(v13); } catch (e) {}
FuzzerInjectionPoint(22);
const v15 = [10,1073741825,16,-2,9007199254740992,-1,3];
FuzzerInjectionPoint(23);
try { v15.some(v15); } catch (e) {}
FuzzerInjectionPoint(24);
[-60038,1024,1,3,-6,-58621];
FuzzerInjectionPoint(25);
[4294967295];
FuzzerInjectionPoint(26);
const v23 = ([-2147483648,10,10000,4294967297])[3];
FuzzerInjectionPoint(27);
function f24(a25, a26, a27) {
FuzzerInjectionPoint(28);
    a26 ?? a26;
FuzzerInjectionPoint(29);
    undefined ?? undefined;
FuzzerInjectionPoint(30);
    function f36(a37) {
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    const v38 = f36.length;
FuzzerInjectionPoint(33);
    v38 / v38;
FuzzerInjectionPoint(34);
    function f40(a41, a42, a43) {
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    const v44 = Array(v38);
FuzzerInjectionPoint(37);
    v44[0] = v23;
FuzzerInjectionPoint(38);
    try { v44.map(f36); } catch (e) {}
FuzzerInjectionPoint(39);
    class C46 {

        constructor(a48, a49) {
FuzzerInjectionPoint(41);
            v44["getUTCHours"]("getUTCHours", f40);
FuzzerInjectionPoint(42);
        }

    }
FuzzerInjectionPoint(44);
    C46.a = f24;
FuzzerInjectionPoint(45);
    C46.a = C46;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
class C52 extends f24 {

}
FuzzerInjectionPoint(49);
C52.c = v13;
FuzzerInjectionPoint(50);
C52.c = C52;
FuzzerInjectionPoint(51);
new C52();
FuzzerInjectionPoint(52);
const v54 = new C52();
FuzzerInjectionPoint(53);
v54.constructor = f0;
FuzzerInjectionPoint(54);
const v55 = v54?.constructor;
FuzzerInjectionPoint(55);
try { new v55(); } catch (e) {}
FuzzerInjectionPoint(56);
%OptimizeFunctionOnNextCall(f24);
FuzzerInjectionPoint(57);
const v57 = f24();
FuzzerInjectionPoint(58);
v57 ?? v57;