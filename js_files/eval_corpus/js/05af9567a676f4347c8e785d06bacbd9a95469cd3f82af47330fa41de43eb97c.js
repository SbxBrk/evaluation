
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
function f17() {
FuzzerInjectionPoint(3);
    class C21 {

        #g;

    }
FuzzerInjectionPoint(6);
    try { C21.bind(12n); } catch (e) {}
FuzzerInjectionPoint(7);
    const v23 = new C21();
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
    const t0 = 151856190n;
FuzzerInjectionPoint(10);
    t0();
FuzzerInjectionPoint(11);
    } catch (e) {}
FuzzerInjectionPoint(12);
    function f26(a27, a28, a29) {
FuzzerInjectionPoint(13);
        const v35 = {

            ...a28,

            set b(a31) {
FuzzerInjectionPoint(16);
            },

        };
FuzzerInjectionPoint(18);
        return v35;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v36 = f26(v23, v23, 12n);
FuzzerInjectionPoint(21);
    for (let v37 = 0; v37 < 5; v37++) {
FuzzerInjectionPoint(22);
        function f38() {
FuzzerInjectionPoint(23);
            return f38;
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        const v39 = f38.arguments;
FuzzerInjectionPoint(26);
        v39 ?? v39;
FuzzerInjectionPoint(27);
        let v41 = 0;
FuzzerInjectionPoint(28);
        do {
FuzzerInjectionPoint(29);
            const v42 = { isExtensible: f38, setPrototypeOf: f26 };
FuzzerInjectionPoint(30);
            try { v42.setPrototypeOf(v42, v42, f26); } catch (e) {}
FuzzerInjectionPoint(31);
            const v44 = v42?.isExtensible;
FuzzerInjectionPoint(32);
            try { v44(); } catch (e) {}
FuzzerInjectionPoint(33);
            try { v44(); } catch (e) {}
FuzzerInjectionPoint(34);
            new Proxy(v36, v42);
FuzzerInjectionPoint(35);
            v41++;
FuzzerInjectionPoint(36);
        } while ((() => {
FuzzerInjectionPoint(37);
                let v49 = 9;
FuzzerInjectionPoint(38);
                v49--;
FuzzerInjectionPoint(39);
                return v41 < v49;
FuzzerInjectionPoint(40);
            })())
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    const v53 = -(-663532.7850352083);
FuzzerInjectionPoint(43);
    function f54(a55, a56) {
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    f54();
FuzzerInjectionPoint(46);
    v53 ^ v53;
FuzzerInjectionPoint(47);
    const v63 = {

        n() {
FuzzerInjectionPoint(49);
        },

        set b(a61) {
FuzzerInjectionPoint(51);
        },

        get a() {
FuzzerInjectionPoint(53);
        },

    };
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f17();
FuzzerInjectionPoint(57);
f17();
FuzzerInjectionPoint(58);
%OptimizeFunctionOnNextCall(f17);
FuzzerInjectionPoint(59);
f17();