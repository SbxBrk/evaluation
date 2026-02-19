
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array(1073741823);
FuzzerInjectionPoint(2);
const t1 = "string";
FuzzerInjectionPoint(3);
t1[1] = "string";
FuzzerInjectionPoint(4);
const v9 = [0.9875322096453784,1.0,-1.2824273527134837e+308,"string"];
FuzzerInjectionPoint(5);
const v12 = Float32Array.bind();
FuzzerInjectionPoint(6);
const v13 = /\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(7);
function f15() {
FuzzerInjectionPoint(8);
    function f17(a18) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v19 = [268435456,1575558225,37116,-246750009,-2147483647,536870912,47033,1024,-333751300,-4294967297];
FuzzerInjectionPoint(11);
    const v20 = [268435441];
FuzzerInjectionPoint(12);
    v20[0] = v20;
FuzzerInjectionPoint(13);
    const v21 = [-1373704668,127,1981834245,536870887,536870889,848808726,-55271,31306,-5877,-1073741824];
FuzzerInjectionPoint(14);
    class C22 {

        constructor(a24, a25) {
FuzzerInjectionPoint(16);
            a25[7] = a25;
FuzzerInjectionPoint(17);
            a25.length ^= 12098;
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    let v27 = C22.length;
FuzzerInjectionPoint(21);
    v27++;
FuzzerInjectionPoint(22);
    const v29 = new C22(v20, v21);
FuzzerInjectionPoint(23);
    const v30 = v29?.constructor;
FuzzerInjectionPoint(24);
    try { new v30(v20, v20); } catch (e) {}
FuzzerInjectionPoint(25);
    const v32 = v29.constructor;
FuzzerInjectionPoint(26);
    v32.name = v32;
FuzzerInjectionPoint(27);
    let v33;
FuzzerInjectionPoint(28);
    try { v33 = new v32(129, 129); } catch (e) {}
FuzzerInjectionPoint(29);
    v33 ?? v33;
FuzzerInjectionPoint(30);
    const v35 = new C22(v29, v21);
FuzzerInjectionPoint(31);
    const v36 = v35.constructor;
FuzzerInjectionPoint(32);
    let v37;
FuzzerInjectionPoint(33);
    try { v37 = new v36(v13, Float32Array); } catch (e) {}
FuzzerInjectionPoint(34);
    v37 ?? v37;
FuzzerInjectionPoint(35);
    const v39 = new C22(v35, v21);
FuzzerInjectionPoint(36);
    /(y[\ca](x)(x)(x)\3*PD?)/dv.toString();
FuzzerInjectionPoint(37);
    /(a(?=b)(8\p{General_Category=Decimal_Number}h(?=)\xed\xb0\x80[8g3(?:a+)+]*)*)/udi;
FuzzerInjectionPoint(38);
    3665n ^ 3665n;
FuzzerInjectionPoint(39);
    65536n >> 65536n;
FuzzerInjectionPoint(40);
    const v47 = 65536n ^ 65536n;
FuzzerInjectionPoint(41);
    v47 ^ v47;
FuzzerInjectionPoint(42);
    const v53 = {

        [v19](a50, a51, a52) {
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(47);
    Int32Array.e = Int32Array;
FuzzerInjectionPoint(48);
    v9["string"] = 0.9875322096453784;
FuzzerInjectionPoint(49);
    v13.__proto__ = v39;
FuzzerInjectionPoint(50);
    function F55(a57, a58) {
FuzzerInjectionPoint(51);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    new F55(v19, "reverse");
FuzzerInjectionPoint(54);
    new F55("reverse", v12);
FuzzerInjectionPoint(55);
    Int32Array.prototype = Int32Array;
FuzzerInjectionPoint(56);
    const v61 = new f17(-163530867);
FuzzerInjectionPoint(57);
    try { v61.constructor(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(58);
    const v63 = v61.constructor();
FuzzerInjectionPoint(59);
    v63 ?? v63;
FuzzerInjectionPoint(60);
    function f65(a66, a67, a68) {
FuzzerInjectionPoint(61);
        f17 * 23588;
FuzzerInjectionPoint(62);
    }
FuzzerInjectionPoint(63);
    try { f65(0.9875322096453784, 0.9875322096453784, -11n); } catch (e) {}
FuzzerInjectionPoint(64);
    const v72 = f65();
FuzzerInjectionPoint(65);
    v72 ?? v72;
FuzzerInjectionPoint(66);
    const v74 = Array();
FuzzerInjectionPoint(67);
    const v75 = v74 ?? v74;
FuzzerInjectionPoint(68);
    try { v75.findLast(v35); } catch (e) {}
FuzzerInjectionPoint(69);
    v75 ?? v75;
FuzzerInjectionPoint(70);
    class C78 {

    }
FuzzerInjectionPoint(72);
    const v79 = f17();
FuzzerInjectionPoint(73);
    v79 ?? v79;
FuzzerInjectionPoint(74);
    const v81 = v79 ?? v79;
FuzzerInjectionPoint(75);
    v81 ?? v81;
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
f15();
FuzzerInjectionPoint(78);
f15();
FuzzerInjectionPoint(79);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(80);
f15();