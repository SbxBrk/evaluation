
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        return a7;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v8 = [268435456,1575558225,37116,-246750009,-2147483647,536870912,47033,1024,-333751300,-4294967297];
FuzzerInjectionPoint(7);
    const v9 = [268435441];
FuzzerInjectionPoint(8);
    const v10 = [-1373704668,127,1981834245,536870887,536870889,848808726,-55271,31306,-5877,-1073741824];
FuzzerInjectionPoint(9);
    class C11 {

        constructor(a13, a14) {
FuzzerInjectionPoint(11);
            a14.length ^= 12098;
FuzzerInjectionPoint(12);
        }

    }
FuzzerInjectionPoint(14);
    C11.length;
FuzzerInjectionPoint(15);
    const v17 = new C11(v9, v10);
FuzzerInjectionPoint(16);
    const v18 = v17.constructor;
FuzzerInjectionPoint(17);
    try { new v18(129, 129); } catch (e) {}
FuzzerInjectionPoint(18);
    const v20 = new C11(v17, v10);
FuzzerInjectionPoint(19);
    const v21 = v20.constructor;
FuzzerInjectionPoint(20);
    try { new v21(v2, Float32Array); } catch (e) {}
FuzzerInjectionPoint(21);
    new C11(v20, v10);
FuzzerInjectionPoint(22);
    /(y[\ca](x)(x)(x)\3*PD?)/dv.toString();
FuzzerInjectionPoint(23);
    /(a(?=b)(8\p{General_Category=Decimal_Number}h(?=)\xed\xb0\x80[8g3(?:a+)+]*)*)/udi;
FuzzerInjectionPoint(24);
    3665n ^ 3665n;
FuzzerInjectionPoint(25);
    65536n ^ 65536n;
FuzzerInjectionPoint(26);
    const v35 = {

        [v8](a32, a33, a34) {
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
    Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(31);
    Int32Array.prototype = Int32Array;
FuzzerInjectionPoint(32);
    const v38 = new f6(-163530867);
FuzzerInjectionPoint(33);
    v38.constructor();
FuzzerInjectionPoint(34);
    function f40(a41, a42, a43) {
FuzzerInjectionPoint(35);
        let v45 = f6 * 23588;
FuzzerInjectionPoint(36);
        v45--;
FuzzerInjectionPoint(37);
        return Array;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    const v47 = f40();
FuzzerInjectionPoint(40);
    v47 ?? v47;
FuzzerInjectionPoint(41);
    const v49 = Array();
FuzzerInjectionPoint(42);
    const v50 = v49 ?? v49;
FuzzerInjectionPoint(43);
    v50 ?? v50;
FuzzerInjectionPoint(44);
    class C52 {

    }
FuzzerInjectionPoint(46);
    const v53 = f6();
FuzzerInjectionPoint(47);
    v53 ?? v53;
FuzzerInjectionPoint(48);
    return Int32Array;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f4();
FuzzerInjectionPoint(51);
f4();
FuzzerInjectionPoint(52);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(53);
f4();