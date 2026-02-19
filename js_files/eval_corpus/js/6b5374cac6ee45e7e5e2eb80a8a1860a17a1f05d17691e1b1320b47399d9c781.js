
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

    static p() {
FuzzerInjectionPoint(5);
        const v3 = ~this;
FuzzerInjectionPoint(6);
        const v4 = super.a;
FuzzerInjectionPoint(7);
        let {"a":v5,"f":v6,"g":v7,...v8} = v4;
FuzzerInjectionPoint(8);
        try { v4(v3, v6, v5); } catch (e) {}
FuzzerInjectionPoint(9);
        const v12 = { maxByteLength: 1492 };
FuzzerInjectionPoint(10);
        C1[0] = C1;
FuzzerInjectionPoint(11);
        return arguments;
FuzzerInjectionPoint(12);
        class C15 {

            268435440 = 7053;

        }
FuzzerInjectionPoint(15);
        const v17 = new SharedArrayBuffer(1492, v12);
FuzzerInjectionPoint(16);
        const v19 = new Int16Array(v17);
FuzzerInjectionPoint(17);
        function f21() {
FuzzerInjectionPoint(18);
            function F23(a25, a26) {
FuzzerInjectionPoint(19);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
                a25 >= a25;
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            new F23(-321066.4472580489);
FuzzerInjectionPoint(23);
            new F23();
FuzzerInjectionPoint(24);
            return f21;
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        const v30 = f21();
FuzzerInjectionPoint(27);
        const v31 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(28);
        function f32(a33, a34) {
FuzzerInjectionPoint(29);
            %OptimizeFunctionOnNextCall(v30);
FuzzerInjectionPoint(30);
            v30();
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        v31.toString = f32;
FuzzerInjectionPoint(33);
        class C36 extends Set {

            [v31] = v31;

        }
FuzzerInjectionPoint(36);
        return v19;
FuzzerInjectionPoint(37);
    }

}
FuzzerInjectionPoint(39);
let v38 = Int8Array.name;
FuzzerInjectionPoint(40);
v38--;
FuzzerInjectionPoint(41);
class C40 {

}
FuzzerInjectionPoint(43);
-9007199254740991 & ~C40;
FuzzerInjectionPoint(44);
new C1();
FuzzerInjectionPoint(45);
new C1();
FuzzerInjectionPoint(46);
new C1();
FuzzerInjectionPoint(47);
new Float64Array(6);
FuzzerInjectionPoint(48);
new Uint8Array(9);
FuzzerInjectionPoint(49);
const v58 = new BigInt64Array(3);
FuzzerInjectionPoint(50);
function f64() {
FuzzerInjectionPoint(51);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(52);
    const v68 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(53);
    v68.length = v68;
FuzzerInjectionPoint(54);
    v68.call(4294967296);
FuzzerInjectionPoint(55);
    const v70 = [4294967296];
FuzzerInjectionPoint(56);
    const v79 = {

        valueOf(a72) {
FuzzerInjectionPoint(58);
            Object.defineProperty([-596992.2717851705,1.3656356845740762e+308], 102, { writable: true, configurable: true, enumerable: true, value: 127 });
FuzzerInjectionPoint(59);
            let v75 = 1.821795989686298e+307;
FuzzerInjectionPoint(60);
            for (let v76 = 0; v76 < 5; v76++) {
FuzzerInjectionPoint(61);
                try { ("toSorted").match(...v76); } catch (e) {}
FuzzerInjectionPoint(62);
                --v75;
FuzzerInjectionPoint(63);
            }
FuzzerInjectionPoint(64);
            %VerifyType(v70);
FuzzerInjectionPoint(65);
        },

    };
FuzzerInjectionPoint(67);
    v79.valueOf();
FuzzerInjectionPoint(68);
    Date.UTC();
FuzzerInjectionPoint(69);
    for (let v84 = 0; v84 < 5; v84++) {
FuzzerInjectionPoint(70);
        v84 >>> v84;
FuzzerInjectionPoint(71);
        function f87() {
FuzzerInjectionPoint(72);
            const v88 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(73);
            function f89(a90, a91) {
FuzzerInjectionPoint(74);
                const v92 = `
FuzzerInjectionPoint(75);
                    try { v58["defineProperties"](); } catch (e) {}
FuzzerInjectionPoint(76);
                `;
FuzzerInjectionPoint(77);
                return eval(v92);
FuzzerInjectionPoint(78);
            }
FuzzerInjectionPoint(79);
            v88.toString = f89;
FuzzerInjectionPoint(80);
            for (let v97 = 0; v97 < 5; v97++) {
FuzzerInjectionPoint(81);
            }
FuzzerInjectionPoint(82);
            const v101 = new WeakSet();
FuzzerInjectionPoint(83);
            function f102() {
FuzzerInjectionPoint(84);
            }
FuzzerInjectionPoint(85);
            const v103 = {};
FuzzerInjectionPoint(86);
            ("-5").anchor(v103, v101, v103).codePointAt();
FuzzerInjectionPoint(87);
            Math.fround(v88);
FuzzerInjectionPoint(88);
            for (let v108 = 0; v108 < 5; v108++) {
FuzzerInjectionPoint(89);
            }
FuzzerInjectionPoint(90);
        }
FuzzerInjectionPoint(91);
        f87();
FuzzerInjectionPoint(92);
    }
FuzzerInjectionPoint(93);
}
FuzzerInjectionPoint(94);
f64();
FuzzerInjectionPoint(95);
f64();
FuzzerInjectionPoint(96);
%OptimizeMaglevOnNextCall(f64);
FuzzerInjectionPoint(97);
class C112 {

    static get f() {
FuzzerInjectionPoint(99);
    }

}
FuzzerInjectionPoint(101);
f64();