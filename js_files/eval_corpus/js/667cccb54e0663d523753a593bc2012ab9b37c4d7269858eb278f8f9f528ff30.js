
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[13,536870887,-1,747125564,0,4294967295,-42175,6,1073741824,1073741824];
FuzzerInjectionPoint(2);
class C3 {

    p(a5, a6) {
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
new C3();
FuzzerInjectionPoint(7);
[4294967297,1073741823,6];
FuzzerInjectionPoint(8);
new Int16Array(93);
FuzzerInjectionPoint(9);
Symbol.toPrimitive;
FuzzerInjectionPoint(10);
function f24() {
FuzzerInjectionPoint(11);
    for (const v26 in "2") {
FuzzerInjectionPoint(12);
        const v30 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(13);
        for (let v31 = 0; v31 < 5; v31++) {
FuzzerInjectionPoint(14);
            [v30];
FuzzerInjectionPoint(15);
            function f33() {
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            class C34 extends f33 {

                #d = f33;

            }
FuzzerInjectionPoint(20);
            const v35 = new C34();
FuzzerInjectionPoint(21);
            const v36 = { ...v35 };
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        try {
FuzzerInjectionPoint(24);
        } catch(e37) {
FuzzerInjectionPoint(25);
        } finally {
FuzzerInjectionPoint(26);
            try {
FuzzerInjectionPoint(27);
            const t0 = "MIN_VALUE";
FuzzerInjectionPoint(28);
            t0();
FuzzerInjectionPoint(29);
            } catch (e) {}
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
        const v39 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(37);
        class C40 {

        }
FuzzerInjectionPoint(39);
        class C41 {

        }
FuzzerInjectionPoint(41);
        const v43 = new Set();
FuzzerInjectionPoint(42);
        function f44() {
FuzzerInjectionPoint(43);
            let [v45] = v43;
FuzzerInjectionPoint(44);
            ({}).p(f44);
FuzzerInjectionPoint(45);
        }
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f24();
FuzzerInjectionPoint(49);
f24();
FuzzerInjectionPoint(50);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(51);
f24();