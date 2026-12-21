const FormattedMessage = require('react-intl').FormattedMessage;
const injectIntl = require('react-intl').injectIntl;
const MediaQuery = require('react-responsive').default;
const connect = require('react-redux').connect;
const PropTypes = require('prop-types');
const React = require('react');

const FooterBox = require('../container/footer.jsx');
const LanguageChooser = require('../../languagechooser/languagechooser.jsx');

const externalLinks = require('../../../lib/external-links.js');
const {frameless} = require('../../../lib/frameless');
const intlShape = require('../../../lib/intl-shape');
const {getLocale} = require('../../../lib/locales.js');
const getScratchWikiLink = require('../../../lib/scratch-wiki');

require('./footer.scss');

const Footer = props => (
    <FooterBox>
        <MediaQuery maxWidth={frameless.mobileIntermediate - 1}>
            <div className="lists">
                <dl>
                    <dd>
                        <a href={externalLinks.scratchFoundation.homepage}>
                            <FormattedMessage id="general.aboutScratch" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchFoundation.donate}>
                            <FormattedMessage id="general.donate" />
                        </a>
                    </dd>
                    <dd>
                        <a href="/contact-us/">
                            <FormattedMessage id="general.contactUs" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchHelpDesk.reportAnIssue}>
                            <FormattedMessage id="general.reportAnIssue" />
                        </a>
                    </dd>
                </dl>
                <dl>
                    <dd>
                        <a href="/community_guidelines">
                            <FormattedMessage id="general.guidelines" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchHelpDesk.terms}>
                            <FormattedMessage id="general.termsOfService" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchHelpDesk.privacyPolicy}>
                            <FormattedMessage id="general.privacyPolicy" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchHelpDesk.dsa}>
                            <FormattedMessage id="general.dsa" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.mit.accessibility}>
                            <FormattedMessage id="general.mitAccessibility" />
                        </a>
                    </dd>
                </dl>
            </div>
        </MediaQuery>
        <MediaQuery minWidth={frameless.mobileIntermediate}>
            <div className="lists">
                <dl>
                    <dt>
                        <FormattedMessage id="general.about" />
                    </dt>
                    <dd>
                        <a href={externalLinks.scratchFoundation.homepage}>
                            <FormattedMessage id="general.aboutScratch" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchFoundation.supporters}>
                            <FormattedMessage id="general.donors" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchFoundation.team}>
                            <FormattedMessage id="general.scratchTeam" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchFoundation.careers}>
                            <FormattedMessage id="general.jobs" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchFoundation.donate}>
                            <FormattedMessage id="general.donate" />
                        </a>
                    </dd>
                </dl>
                <dl>
                    <dt>
                        <FormattedMessage id="general.community" />
                    </dt>
                    <dd>
                        <a href="/community_guidelines">
                            <FormattedMessage id="general.guidelines" />
                        </a>
                    </dd>
                    <dd>
                        <a href="/discuss/">
                            <FormattedMessage id="footer.discuss" />
                        </a>
                    </dd>
                    <dd>
                        <a href={props.scratchWikiLink}>
                            <FormattedMessage id="general.wiki" />
                        </a>
                    </dd>
                </dl>

                <dl>
                    <dt>
                        <FormattedMessage id="general.support" />
                    </dt>
                    <dd>
                        <a href="/starter-projects">
                            <FormattedMessage id="general.starterProjects" />
                        </a>
                    </dd>
                    <dd>
                        <a href="/ideas">
                            <FormattedMessage id="general.ideas" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchFoundation.tools}>
                            <FormattedMessage id="general.download" />
                        </a>
                    </dd>
                    <dd>
                        <a href="/contact-us/">
                            <FormattedMessage id="general.contactUs" />
                        </a>
                    </dd>
                </dl>

                <dl>
                    <dt>
                        <FormattedMessage id="general.educatorsAndParents" />
                    </dt>
                    <dd>
                        <a href={externalLinks.scratchFoundation.forEducators}>
                            <FormattedMessage id="general.forEducators" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchFoundation.forFamilies}>
                            <FormattedMessage id="general.forParents" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchHelpDesk.reportAnIssue}>
                            <FormattedMessage id="general.reportAnIssue" />
                        </a>
                    </dd>
                </dl>

                <dl>
                    <dt>
                        <FormattedMessage id="general.legal" />
                    </dt>
                    <dd>
                        <a href={externalLinks.scratchHelpDesk.terms}>
                            <FormattedMessage id="general.termsOfService" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchHelpDesk.privacyPolicy}>
                            <FormattedMessage id="general.privacyPolicy" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchHelpDesk.cookies}>
                            <FormattedMessage id="general.cookies" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchHelpDesk.dmca}>
                            <FormattedMessage id="general.dmca" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.scratchHelpDesk.dsa}>
                            <FormattedMessage id="general.dsa" />
                        </a>
                    </dd>
                    <dd>
                        <a href={externalLinks.mit.accessibility}>
                            <FormattedMessage id="general.mitAccessibility" />
                        </a>
                    </dd>
                </dl>
            </div>
        </MediaQuery>
        <LanguageChooser locale={getLocale()} />
    </FooterBox>
);

Footer.propTypes = {
    intl: intlShape.isRequired, // eslint-disable-line react/no-unused-prop-types
    scratchWikiLink: PropTypes.string
};

const mapStateToProps = (state, ownProps) => ({
    scratchWikiLink: getScratchWikiLink(ownProps.intl.locale)
});

const ConnectedFooter = connect(mapStateToProps)(Footer);
module.exports = injectIntl(ConnectedFooter);
