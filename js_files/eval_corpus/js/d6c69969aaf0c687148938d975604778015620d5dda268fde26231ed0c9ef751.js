
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    const v4 = { __proto__: a3 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(f2);
FuzzerInjectionPoint(8);
function F6() {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { F0(); } catch (e) {}
FuzzerInjectionPoint(12);
class C9 {

    static f;

    g = F6;

}
FuzzerInjectionPoint(16);
C9.b = C9;
FuzzerInjectionPoint(17);
new F0();
FuzzerInjectionPoint(18);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
function f11() {
FuzzerInjectionPoint(21);
    const v12 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(22);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(23);
        const v14 = v13++;
FuzzerInjectionPoint(24);
        `-131369377${v14}13634`;
FuzzerInjectionPoint(25);
        const v16 = {};
FuzzerInjectionPoint(26);
        function f17(a18) {
FuzzerInjectionPoint(27);
            return v16;
FuzzerInjectionPoint(28);
        }
FuzzerInjectionPoint(29);
        const v19 = v12 - v14;
FuzzerInjectionPoint(30);
        ArrayBuffer.length;
FuzzerInjectionPoint(31);
        const v23 = { maxByteLength: 257 };
FuzzerInjectionPoint(32);
        v23.maxByteLength;
FuzzerInjectionPoint(33);
        const v26 = new ArrayBuffer(257, v23);
FuzzerInjectionPoint(34);
        function f27() {
FuzzerInjectionPoint(35);
            function f29() {
FuzzerInjectionPoint(36);
                [536870912,4];
FuzzerInjectionPoint(37);
                Math.exp(Int32Array);
FuzzerInjectionPoint(38);
                return f29;
FuzzerInjectionPoint(39);
            }
FuzzerInjectionPoint(40);
            f29();
FuzzerInjectionPoint(41);
            f29();
FuzzerInjectionPoint(42);
            %OptimizeMaglevOnNextCall(f29);
FuzzerInjectionPoint(43);
            f29();
FuzzerInjectionPoint(44);
            return f27;
FuzzerInjectionPoint(45);
        }
FuzzerInjectionPoint(46);
        const v36 = f27();
FuzzerInjectionPoint(47);
        const v37 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(48);
        function f38(a39, a40) {
FuzzerInjectionPoint(49);
            %OptimizeFunctionOnNextCall(v36);
FuzzerInjectionPoint(50);
            v36();
FuzzerInjectionPoint(51);
        }
FuzzerInjectionPoint(52);
        v37.toString = f38;
FuzzerInjectionPoint(53);
        try { new Int32Array(v12, v12, v19); } catch (e) {}
FuzzerInjectionPoint(54);
        function f44() {
FuzzerInjectionPoint(55);
            return f44;
FuzzerInjectionPoint(56);
        }
FuzzerInjectionPoint(57);
        class C47 {

            static [1542698282] = 1000000.0;

        }
FuzzerInjectionPoint(60);
        try { (257).filter(v14); } catch (e) {}
FuzzerInjectionPoint(61);
        const v49 = new Int32Array(v26);
FuzzerInjectionPoint(62);
        let v50;
FuzzerInjectionPoint(63);
        try { v50 = v49.map(v12); } catch (e) {}
FuzzerInjectionPoint(64);
        v50 ?? v50;
FuzzerInjectionPoint(65);
        const v52 = v12[v13];
FuzzerInjectionPoint(66);
        const v53 = v52 != v52;
FuzzerInjectionPoint(67);
        [536870887,6];
FuzzerInjectionPoint(68);
        v53 || v53;
FuzzerInjectionPoint(69);
    }
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
f11();
FuzzerInjectionPoint(72);
f11();
FuzzerInjectionPoint(73);
f11();
FuzzerInjectionPoint(74);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(75);
f11();